"""
File Location: backend/app/schemas/user.py
Pydantic schemas for User registration and login
"""

from pydantic import BaseModel, EmailStr
from typing import Optional, Literal


class UserBase(BaseModel):
    """Base user schema"""
    email: EmailStr
    role: Literal["patient", "doctor", "lab_assistant", "admin"]


class UserRegister(UserBase):
    """User registration schema"""
    password: str
    full_name: str


class UserLogin(BaseModel):
    """User login schema"""
    email: EmailStr
    password: str


class UserResponse(UserBase):
    """User response schema"""
    id: Optional[str] = None
    is_active: bool = True
    is_verified: bool = False

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    """Token response schema"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse