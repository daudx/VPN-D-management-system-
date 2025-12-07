from sqlalchemy import Column, Integer, String, DateTime, Text
from datetime import datetime
from app.db.base import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    action = Column(String)
    details = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)
    admin_id = Column(Integer, nullable=True)

class VPNLog(Base):
    __tablename__ = "vpn_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    device_id = Column(Integer, nullable=True)
    event = Column(String)
    bytes_sent = Column(Integer, default=0)
    bytes_received = Column(Integer, default=0)
    last_handshake = Column(DateTime, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
