from pydantic import BaseModel
from datetime import datetime

class VPNUserCreate(BaseModel):
    username: str

class VPNUserResponse(BaseModel):
    id: int
    username: str
    active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
