from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.log import AuditLog, VPNLog
from app.models.admin import Admin
from app.core.security import get_current_admin

router = APIRouter()

@router.get("/auth")
async def get_auth_logs(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    logs = db.query(AuditLog).filter(AuditLog.action.in_(["LOGIN", "LOGOUT"])).all()
    return {"logs": logs}

@router.get("/vpn")
async def get_vpn_logs(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    logs = db.query(VPNLog).all()
    return {"logs": logs}
