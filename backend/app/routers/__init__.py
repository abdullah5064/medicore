"""
Backend/app/routers/__init__.py
Routers package
"""

from .auth import router as auth_router
from .patients import router as patients_router
from .appointments import router as appointments_router

__all__ = [
    "auth_router",
    "patients_router",
    "appointments_router",
]