from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
from app.db.session import get_db
from app.models.admin import Admin
from app.schemas.auth import AdminLogin, TokenResponse, AdminResponse
from app.core.security import verify_password, get_password_hash, create_access_token, get_current_admin
from app.core.config import settings

router = APIRouter()

@router.post("/login", response_model=TokenResponse)
async def login(credentials: AdminLogin, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == credentials.email).first()
    if not admin or not verify_password(credentials.password, admin.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": str(admin.id)}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "admin": AdminResponse.from_orm(admin)
    }

@router.get("/me", response_model=AdminResponse)
async def get_current_admin_info(current_admin: Admin = Depends(get_current_admin)):
    return AdminResponse.from_orm(current_admin)

@router.post("/logout")
async def logout():
    return {"message": "Logged out successfully"}
