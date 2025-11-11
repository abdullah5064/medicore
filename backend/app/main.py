"""
File Location: backend/app/main.py
Main FastAPI application
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.database import connect_to_mongo, close_mongo_connection
from app.config import settings
from app.routers import auth_router, patients_router, appointments_router
from app.routers import auth, patients, appointments, patient_search



# Lifespan events
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application startup and shutdown"""
    # Startup
    print("🚀 Starting Medicore Backend...")
    await connect_to_mongo()
    yield
    # Shutdown
    print("🛑 Shutting down Medicore Backend...")
    await close_mongo_connection()


# Create FastAPI app
app = FastAPI(
    title="Medicore API",
    description="Hospital Digital Health Record System",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware FIRST (before routers)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(patients_router)
app.include_router(appointments_router)
app.include_router(patient_search.router)


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Medicore API",
        "version": settings.app_version,
        "description": "Where Every Record Meets Precision"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "app": settings.app_name
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )