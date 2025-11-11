"""
File Location: backend/app/models/patient.py
Enhanced Patient Model with Medical Records
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field

class MedicalHistory(BaseModel):
    condition: str
    diagnosed_date: str
    status: str  # active, resolved, chronic
    notes: Optional[str] = None

class Allergy(BaseModel):
    allergen: str
    severity: str  # mild, moderate, severe
    reaction: str

class Medication(BaseModel):
    name: str
    dosage: str
    frequency: str
    prescribed_date: str
    prescribed_by: str
    status: str  # active, completed, discontinued

class LabResult(BaseModel):
    test_name: str
    result: str
    date: str
    lab_id: str
    uploaded_by: str
    file_url: Optional[str] = None

class DoctorNote(BaseModel):
    doctor_id: str
    doctor_name: str
    date: str
    diagnosis: str
    prescription: str
    notes: str
    follow_up_date: Optional[str] = None

class PatientBase(BaseModel):
    full_name: str
    phone: str
    blood_group: str
    gender: str
    date_of_birth: str
    address: str
    emergency_contact: str
    national_id: Optional[str] = None

class PatientCreate(PatientBase):
    user_id: str

class PatientUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    blood_group: Optional[str] = None
    gender: Optional[str] = None
    address: Optional[str] = None
    emergency_contact: Optional[str] = None

class Patient(PatientBase):
    id: Optional[str] = Field(None, alias="_id")
    patient_id: str
    user_id: str
    email: str
    age: int
    
    # Medical Records
    medical_history: List[MedicalHistory] = []
    allergies: List[Allergy] = []
    chronic_conditions: List[str] = []
    current_medications: List[Medication] = []
    lab_results: List[LabResult] = []
    doctor_notes: List[DoctorNote] = []
    
    # Metadata
    total_visits: int = 0
    last_appointment_date: Optional[str] = None
    registered_date: str
    patient_type: str = "new"
    qr_code: Optional[str] = None
    
    is_active: bool = True
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

    class Config:
        populate_by_name = True
