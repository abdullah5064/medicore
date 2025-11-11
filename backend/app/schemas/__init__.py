"""
Backend/app/schemas/__init__.py
Schemas package
"""

from .user import UserBase, UserRegister, UserLogin, UserResponse, TokenResponse
from .patient import PatientBase, PatientCreate, PatientUpdate, PatientResponse, MedicalHistory
from .appointment import AppointmentBase, AppointmentCreate, AppointmentUpdate, AppointmentResponse

__all__ = [
    "UserBase",
    "UserRegister",
    "UserLogin",
    "UserResponse",
    "TokenResponse",
    "PatientBase",
    "PatientCreate",
    "PatientUpdate",
    "PatientResponse",
    "MedicalHistory",
    "AppointmentBase",
    "AppointmentCreate",
    "AppointmentUpdate",
    "AppointmentResponse",
]