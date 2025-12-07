from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.device import Device
from app.models.vpn_user import VPNUser
from app.models.admin import Admin
from app.schemas.device import DeviceCreate, DeviceResponse, DeviceConfigResponse
from app.core.security import get_current_admin
from app.services.wireguard_service import WireGuardService
import os

router = APIRouter()
wg_service = WireGuardService()

@router.post("/", response_model=DeviceResponse)
async def create_device(device: DeviceCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    user = db.query(VPNUser).filter(VPNUser.id == device.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Generate WireGuard keys and config
    private_key, public_key = wg_service.generate_key_pair()
    assigned_ip = wg_service.allocate_ip()
    config_content = wg_service.generate_config(private_key, assigned_ip)
    
    new_device = Device(
        user_id=device.user_id,
        device_name=device.device_name,
        public_key=public_key,
        private_key=private_key,
        assigned_ip=assigned_ip,
        config_content=config_content
    )
    
    db.add(new_device)
    db.commit()
    db.refresh(new_device)
    
    # Add peer to WireGuard
    wg_service.add_peer(public_key, assigned_ip)
    
    return new_device

@router.get("/{device_id}/config", response_model=DeviceConfigResponse)
async def get_device_config(device_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    return {"config_content": device.config_content}

@router.get("/{device_id}/download")
async def download_config(device_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    config_path = f"/tmp/{device.device_name}.conf"
    with open(config_path, 'w') as f:
        f.write(device.config_content)
    
    return FileResponse(config_path, filename=f"{device.device_name}.conf")

@router.delete("/{device_id}")
async def delete_device(device_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    # Remove from WireGuard
    wg_service.remove_peer(device.public_key)
    
    db.delete(device)
    db.commit()
    return {"message": "Device deleted successfully"}

@router.get("/user/{user_id}", response_model=list[DeviceResponse])
async def list_user_devices(user_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    devices = db.query(Device).filter(Device.user_id == user_id).all()
    return devices
