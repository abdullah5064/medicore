"""
File Location: backend/app/database.py
MongoDB connection setup with Motor (async driver)
FIXED VERSION
"""

from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
import logging

logger = logging.getLogger(__name__)

# Global database instance
client = None
db = None


async def connect_to_mongo():
    """Connect to MongoDB"""
    global client, db
    try:
        client = AsyncIOMotorClient(settings.mongodb_url)
        db = client[settings.database_name]
        
        # Verify connection
        await client.admin.command('ping')
        logger.info(f"✅ Connected to MongoDB: {settings.database_name}")
        print(f"✅ Connected to MongoDB: {settings.database_name}")
    except Exception as e:
        logger.error(f"❌ Failed to connect to MongoDB: {e}")
        print(f"❌ Failed to connect to MongoDB: {e}")
        raise


async def close_mongo_connection():
    """Close MongoDB connection"""
    global client
    try:
        if client:
            client.close()
            logger.info("✅ Closed MongoDB connection")
            print("✅ Closed MongoDB connection")
    except Exception as e:
        logger.error(f"❌ Failed to close MongoDB connection: {e}")
        print(f"❌ Failed to close MongoDB connection: {e}")


def get_database():
    """Get database instance"""
    if db is None:
        raise RuntimeError("Database not connected. Call connect_to_mongo() first.")
    return db
