from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from datetime import datetime
from app.db.base import Base

class Device(Base):
    __tablename__ = "devices"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("vpn_users.id"))
    device_name = Column(String)
    public_key = Column(String, unique=True)
    private_key = Column(String)
    assigned_ip = Column(String, unique=True)
    config_content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
