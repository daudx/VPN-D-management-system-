from fastapi import APIRouter, Depends
from app.models.admin import Admin
from app.core.security import get_current_admin
from app.services.wireguard_service import WireGuardService
from pydantic import BaseModel

router = APIRouter()
wg_service = WireGuardService()

class ServerStatus(BaseModel):
    status: str
    active_peers: int
    bytes_in: int
    bytes_out: int
    uptime: str

@router.get("/status", response_model=ServerStatus)
async def get_server_status(current_admin: Admin = Depends(get_current_admin)):
    return wg_service.get_status()

@router.get("/logs")
async def get_server_logs(current_admin: Admin = Depends(get_current_admin)):
    return {"logs": wg_service.get_logs()}
