"""
Smart Patient Search with Role-Based Access
"""
from fastapi import APIRouter, HTTPException, Depends, Query
from app.database import get_database
from app.utils.security import get_current_user
from typing import Optional
from datetime import datetime, timedelta

router = APIRouter(prefix="/api/search", tags=["Patient Search"])

def validate_captcha(captcha_token: str) -> bool:
    """Validate reCAPTCHA token"""
    # For development, accept any non-empty token
    # TODO: Integrate with Google reCAPTCHA API in production
    return bool(captcha_token)

@router.get("/patient")
async def search_patient(
    search_query: str = Query(..., description="Patient ID, Email, or National ID"),
    captcha_token: str = Query(..., description="reCAPTCHA token"),
    current_user: dict = Depends(get_current_user)
):
    """
    Smart Patient Search with CAPTCHA verification
    """
    
    # Verify CAPTCHA
    if not validate_captcha(captcha_token):
        raise HTTPException(status_code=400, detail="Invalid CAPTCHA")
    
    db = get_database()
    patients_collection = db["patients"]
    
    user_role = current_user.get("role")
    user_id = current_user.get("id")
    
    # Build search query
    search_filter = {
        "$or": [
            {"patient_id": search_query},
            {"email": search_query},
            {"national_id": search_query}
        ]
    }
    
    # Role-based access control
    if user_role == "patient":
        search_filter["user_id"] = user_id
    elif user_role in ["doctor", "lab_assistant"]:
        pass
    elif user_role == "admin":
        pass
    else:
        raise HTTPException(status_code=403, detail="Unauthorized role")
    
    # Execute search
    patient = await patients_collection.find_one(search_filter)
    
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found or access denied")
    
    # Anonymize data for admins
    if user_role == "admin":
        patient["full_name"] = f"Patient-{patient['patient_id'][-6:]}"
        patient["email"] = "***@***.com"
        patient["phone"] = "***-***-****"
        patient["national_id"] = "***"
    
    # Determine patient type
    registered_date = datetime.fromisoformat(patient["registered_date"])
    six_months_ago = datetime.now() - timedelta(days=180)
    
    if registered_date >= six_months_ago:
        patient["patient_type"] = "new"
        patient["badge_color"] = "blue"
    else:
        patient["patient_type"] = "regular"
        patient["badge_color"] = "green"
    
    patient["_id"] = str(patient["_id"])
    
    return {
        "success": True,
        "patient": patient,
        "access_level": user_role
    }

@router.get("/patient/{patient_id}")
async def get_patient_by_id(
    patient_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get full patient profile by Patient ID"""
    
    db = get_database()
    patients_collection = db["patients"]
    
    user_role = current_user.get("role")
    user_id = current_user.get("id")
    
    patient = await patients_collection.find_one({"patient_id": patient_id})
    
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    if user_role == "patient" and patient["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    patient["_id"] = str(patient["_id"])
    
    return patient
