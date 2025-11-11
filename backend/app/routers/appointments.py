"""
File Location: backend/app/routers/appointments.py
Appointment booking and scheduling endpoints
"""

from fastapi import APIRouter, HTTPException, status, Header
from typing import Optional, List
from bson import ObjectId
from datetime import datetime
from app.database import get_database
from app.schemas import AppointmentCreate, AppointmentUpdate, AppointmentResponse
from app.utils import decode_access_token

router = APIRouter(prefix="/api/appointments", tags=["appointments"])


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


@router.post("/", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
async def book_appointment(appointment_data: AppointmentCreate, current_user: dict = None):
    """Book a new appointment (Feature 10)"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    # Verify patient exists
    patient = await db.patients.find_one({"patient_id": appointment_data.patient_id})
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )
    
    # Verify doctor exists
    doctor = await db.users.find_one({"_id": ObjectId(appointment_data.doctor_id), "role": "doctor"})
    if not doctor:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor not found"
        )
    
    # Check if appointment slot is available
    existing_appointment = await db.appointments.find_one({
        "doctor_id": appointment_data.doctor_id,
        "appointment_date": appointment_data.appointment_date,
        "status": {"$in": ["pending", "confirmed", "completed"]}
    })
    
    if existing_appointment:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Doctor is not available at this time"
        )
    
    appointment_doc = {
        "patient_id": appointment_data.patient_id,
        "doctor_id": appointment_data.doctor_id,
        "appointment_date": appointment_data.appointment_date,
        "status": "pending",
        "reason": appointment_data.reason,
        "notes": appointment_data.notes,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = await db.appointments.insert_one(appointment_doc)
    
    return {
        "id": str(result.inserted_id),
        "patient_id": appointment_data.patient_id,
        "doctor_id": appointment_data.doctor_id,
        "appointment_date": appointment_data.appointment_date,
        "status": "pending",
        "reason": appointment_data.reason,
        "notes": appointment_data.notes,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }


@router.get("/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(appointment_id: str, current_user: dict = None):
    """Get appointment details"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    try:
        appointment = await db.appointments.find_one({"_id": ObjectId(appointment_id)})
    except:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    return {
        "id": str(appointment["_id"]),
        "patient_id": appointment["patient_id"],
        "doctor_id": appointment["doctor_id"],
        "appointment_date": appointment["appointment_date"],
        "status": appointment["status"],
        "reason": appointment.get("reason"),
        "notes": appointment.get("notes"),
        "created_at": appointment.get("created_at"),
        "updated_at": appointment.get("updated_at")
    }


@router.put("/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(appointment_id: str, appointment_data: AppointmentUpdate, current_user: dict = None):
    """Update appointment status (Feature 11 - Doctor accepts/rejects)"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    try:
        appointment = await db.appointments.find_one({"_id": ObjectId(appointment_id)})
    except:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    # Check if current user is the doctor
    if current_user["role"] != "doctor" and appointment["doctor_id"] != current_user["sub"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only assigned doctor can update appointment"
        )
    
    update_data = {
        "status": appointment_data.status,
        "updated_at": datetime.utcnow()
    }
    
    if appointment_data.notes:
        update_data["notes"] = appointment_data.notes
    
    await db.appointments.update_one(
        {"_id": ObjectId(appointment_id)},
        {"$set": update_data}
    )
    
    updated_appointment = await db.appointments.find_one({"_id": ObjectId(appointment_id)})
    
    return {
        "id": str(updated_appointment["_id"]),
        "patient_id": updated_appointment["patient_id"],
        "doctor_id": updated_appointment["doctor_id"],
        "appointment_date": updated_appointment["appointment_date"],
        "status": updated_appointment["status"],
        "reason": updated_appointment.get("reason"),
        "notes": updated_appointment.get("notes"),
        "created_at": updated_appointment.get("created_at"),
        "updated_at": updated_appointment.get("updated_at")
    }


@router.get("/patient/{patient_id}", response_model=List[AppointmentResponse])
async def get_patient_appointments(patient_id: str, current_user: dict = None):
    """Get all appointments for a patient"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    appointments = []
    async for appointment in db.appointments.find({"patient_id": patient_id}):
        appointments.append({
            "id": str(appointment["_id"]),
            "patient_id": appointment["patient_id"],
            "doctor_id": appointment["doctor_id"],
            "appointment_date": appointment["appointment_date"],
            "status": appointment["status"],
            "reason": appointment.get("reason"),
            "notes": appointment.get("notes"),
            "created_at": appointment.get("created_at"),
            "updated_at": appointment.get("updated_at")
        })
    
    return appointments


@router.get("/doctor/{doctor_id}", response_model=List[AppointmentResponse])
async def get_doctor_appointments(doctor_id: str, current_user: dict = None):
    """Get all appointments for a doctor"""
    if current_user is None:
        current_user = await get_current_user()
    
    db = get_database()
    
    appointments = []
    async for appointment in db.appointments.find({"doctor_id": doctor_id}):
        appointments.append({
            "id": str(appointment["_id"]),
            "patient_id": appointment["patient_id"],
            "doctor_id": appointment["doctor_id"],
            "appointment_date": appointment["appointment_date"],
            "status": appointment["status"],
            "reason": appointment.get("reason"),
            "notes": appointment.get("notes"),
            "created_at": appointment.get("created_at"),
            "updated_at": appointment.get("updated_at")
        })
    
    return appointments