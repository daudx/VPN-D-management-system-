from app.db.session import engine, SessionLocal
from app.db.base import Base
from app.models.admin import Admin
from app.models.vpn_user import VPNUser
from app.models.device import Device
from app.models.log import AuditLog, VPNLog
from app.core.security import get_password_hash

# Create tables
Base.metadata.create_all(bind=engine)

# Create default admin
db = SessionLocal()
admin = db.query(Admin).filter(Admin.email == "admin@vpn.local").first()
if not admin:
    admin = Admin(
        email="admin@vpn.local",
        hashed_password=get_password_hash("admin123")
    )
    db.add(admin)
    db.commit()
    print("Default admin created: admin@vpn.local / admin123")
else:
    print("Admin already exists")

db.close()
