"""
File Location: backend/app/models/appointment.py
Appointment model for MongoDB
"""

from typing import Optional
from datetime import datetime
from pydantic import BaseModel


class Appointment(BaseModel):
    """Appointment model"""
    id: Optional[str] = None
    patient_id: str
    doctor_id: str
    appointment_date: datetime
    status: str = "pending"  # pending, confirmed, rejected, completed, cancelled
    reason: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime = datetime.utcnow()
    updated_at: datetime = datetime.utcnow()

    class Config:
        from_attributes = True