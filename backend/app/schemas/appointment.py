"""
Backend/app/schemas/appointment.py
Pydantic schemas for Appointment booking and scheduling
"""

from pydantic import BaseModel
from typing import Optional, Literal
from datetime import datetime


class AppointmentBase(BaseModel):
    """Base appointment schema"""
    patient_id: str
    doctor_id: str
    appointment_date: datetime
    reason: Optional[str] = None
    notes: Optional[str] = None


class AppointmentCreate(AppointmentBase):
    """Appointment creation schema"""
    pass


class AppointmentUpdate(BaseModel):
    """Appointment update schema"""
    status: Literal["pending", "confirmed", "rejected", "completed", "cancelled"]
    notes: Optional[str] = None
    reason: Optional[str] = None


class AppointmentResponse(AppointmentBase):
    """Appointment response schema"""
    id: Optional[str] = None
    status: Literal["pending", "confirmed", "rejected", "completed", "cancelled"] = "pending"
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True