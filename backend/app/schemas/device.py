from pydantic import BaseModel
from datetime import datetime

class DeviceCreate(BaseModel):
    user_id: int
    device_name: str

class DeviceResponse(BaseModel):
    id: int
    user_id: int
    device_name: str
    public_key: str
    assigned_ip: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class DeviceConfigResponse(BaseModel):
    config_content: str
