from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.vpn_user import VPNUser
from app.models.admin import Admin
from app.schemas.user import VPNUserCreate, VPNUserResponse
from app.core.security import get_current_admin

router = APIRouter()

@router.post("/", response_model=VPNUserResponse)
async def create_user(user: VPNUserCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    existing_user = db.query(VPNUser).filter(VPNUser.username == user.username).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exists")
    
    new_user = VPNUser(username=user.username)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.get("/", response_model=list[VPNUserResponse])
async def list_users(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    users = db.query(VPNUser).all()
    return users

@router.get("/{user_id}", response_model=VPNUserResponse)
async def get_user(user_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    user = db.query(VPNUser).filter(VPNUser.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.delete("/{user_id}")
async def delete_user(user_id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    user = db.query(VPNUser).filter(VPNUser.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}
