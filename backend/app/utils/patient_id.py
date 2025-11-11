"""
Backend/app/utils/patient_id.py
Unique patient ID generation
"""

import uuid
from datetime import datetime


def generate_patient_id() -> str:
    """Generate unique patient ID in format: MED-YYYYMMDD-XXXX"""
    timestamp = datetime.now().strftime("%Y%m%d")
    unique_id = str(uuid.uuid4().hex[:8]).upper()
    return f"MED-{timestamp}-{unique_id}"