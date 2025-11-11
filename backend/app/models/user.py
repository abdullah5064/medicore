"""
File Location: backend/app/models/user.py
User model for MongoDB
"""

from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, EmailStr


class User(BaseModel):
    """User model"""
    id: Optional[str] = None
    email: EmailStr
    hashed_password: str
    full_name: str
    role: str  # patient, doctor, lab_assistant, admin
    is_active: bool = True
    is_verified: bool = False
    created_at: datetime = datetime.utcnow()
    updated_at: datetime = datetime.utcnow()

    class Config:
        from_attributes = True