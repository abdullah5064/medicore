"""
File Location: backend/app/routers/patients.py
Patient profile management endpoints
"""

from fastapi import APIRouter, HTTPException, status, Header
from bson import ObjectId
from typing import Optional
from app.database import get_database
from app.schemas import PatientCreate, PatientUpdate, PatientResponse
from app.utils import generate_patient_id, decode_access_token

router = APIRouter(prefix="/api/patients", tags=["patients"])


async def get_current_user(authorization: Optional[str] = Header(None)):
    """Get current user from JWT token"""
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization header"
        )
    
    try:
        token = authorization.split(" ")[1]
        payload = decode_access_token(token)
        return payload
    except (IndexError, KeyError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token format"
        )


@router.post("/", response_model=PatientResponse, status_code=status.HTTP_201_CREATED)
async def create_patient(patient_data: PatientCreate, current_user: dict = None):
    """Create patient profile"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    # Check if patient already exists for this user
    existing_patient = await db.patients.find_one({"user_id": patient_data.user_id})
    if existing_patient:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Patient profile already exists for this user"
        )
    
    # Generate unique patient ID
    patient_id = generate_patient_id()
    
    patient_doc = {
        "patient_id": patient_id,
        "user_id": patient_data.user_id,
        "full_name": patient_data.full_name,
        "date_of_birth": patient_data.date_of_birth,
        "phone": patient_data.phone,
        "blood_group": patient_data.blood_group,
        "gender": patient_data.gender,
        "address": patient_data.address,
        "emergency_contact": patient_data.emergency_contact,
        "medical_history": patient_data.medical_history.dict() if patient_data.medical_history else {},
        "created_at": None,
        "updated_at": None
    }
    
    result = await db.patients.insert_one(patient_doc)
    patient_doc["_id"] = result.inserted_id
    
    return {
        "patient_id": patient_id,
        "id": str(result.inserted_id),
        "user_id": patient_data.user_id,
        "full_name": patient_data.full_name,
        "date_of_birth": patient_data.date_of_birth,
        "phone": patient_data.phone,
        "blood_group": patient_data.blood_group,
        "gender": patient_data.gender,
        "address": patient_data.address,
        "emergency_contact": patient_data.emergency_contact,
        "medical_history": patient_data.medical_history
    }


@router.get("/{patient_id}", response_model=PatientResponse)
async def get_patient(patient_id: str, current_user: dict = None):
    """Get patient profile by patient ID"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    patient = await db.patients.find_one({"patient_id": patient_id})
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )
    
    return {
        "patient_id": patient["patient_id"],
        "id": str(patient["_id"]),
        "user_id": patient["user_id"],
        "full_name": patient["full_name"],
        "date_of_birth": patient["date_of_birth"],
        "phone": patient["phone"],
        "blood_group": patient.get("blood_group"),
        "gender": patient.get("gender"),
        "address": patient.get("address"),
        "emergency_contact": patient.get("emergency_contact"),
        "medical_history": patient.get("medical_history", {})
    }


@router.put("/{patient_id}", response_model=PatientResponse)
async def update_patient(patient_id: str, patient_data: PatientUpdate, current_user: dict = None):
    """Update patient profile"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    # Find patient
    patient = await db.patients.find_one({"patient_id": patient_id})
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )
    
    # Prepare update data
    update_data = {}
    if patient_data.full_name:
        update_data["full_name"] = patient_data.full_name
    if patient_data.phone:
        update_data["phone"] = patient_data.phone
    if patient_data.blood_group:
        update_data["blood_group"] = patient_data.blood_group
    if patient_data.gender:
        update_data["gender"] = patient_data.gender
    if patient_data.address:
        update_data["address"] = patient_data.address
    if patient_data.emergency_contact:
        update_data["emergency_contact"] = patient_data.emergency_contact
    if patient_data.medical_history:
        update_data["medical_history"] = patient_data.medical_history.dict()
    
    update_data["updated_at"] = None
    
    await db.patients.update_one({"patient_id": patient_id}, {"$set": update_data})
    
    # Return updated patient
    updated_patient = await db.patients.find_one({"patient_id": patient_id})
    
    return {
        "patient_id": updated_patient["patient_id"],
        "id": str(updated_patient["_id"]),
        "user_id": updated_patient["user_id"],
        "full_name": updated_patient["full_name"],
        "date_of_birth": updated_patient["date_of_birth"],
        "phone": updated_patient["phone"],
        "blood_group": updated_patient.get("blood_group"),
        "gender": updated_patient.get("gender"),
        "address": updated_patient.get("address"),
        "emergency_contact": updated_patient.get("emergency_contact"),
        "medical_history": updated_patient.get("medical_history", {})
    }