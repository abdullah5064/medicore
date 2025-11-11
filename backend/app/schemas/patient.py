"""
Backend/app/schemas/patient.py
Pydantic schemas for Patient profile
"""

from pydantic import BaseModel
from typing import Optional, List
from datetime import date


class MedicalHistory(BaseModel):
    """Medical history schema"""
    allergies: Optional[List[str]] = []
    past_surgeries: Optional[List[str]] = []
    chronic_conditions: Optional[List[str]] = []
    medications: Optional[List[str]] = []


class PatientBase(BaseModel):
    """Base patient schema"""
    full_name: str
    date_of_birth: date
    phone: str
    blood_group: Optional[str] = None
    gender: Optional[str] = None
    address: Optional[str] = None
    emergency_contact: Optional[str] = None
    medical_history: Optional[MedicalHistory] = MedicalHistory()


class PatientCreate(PatientBase):
    """Patient creation schema"""
    user_id: str


class PatientUpdate(BaseModel):
    """Patient update schema"""
    full_name: Optional[str] = None
    phone: Optional[str] = None
    blood_group: Optional[str] = None
    gender: Optional[str] = None
    address: Optional[str] = None
    emergency_contact: Optional[str] = None
    medical_history: Optional[MedicalHistory] = None


class PatientResponse(PatientBase):
    """Patient response schema"""
    patient_id: str
    user_id: str
    id: Optional[str] = None

    class Config:
        from_attributes = True