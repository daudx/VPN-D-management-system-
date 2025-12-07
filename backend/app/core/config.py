from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://vpnadmin:vpnpassword@localhost/vpndb"
    SECRET_KEY: str = "postgres"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    WIREGUARD_INTERFACE: str = "wg0"
    WIREGUARD_CONFIG_PATH: str = "/etc/wireguard/wg0.conf"
    SERVER_PUBLIC_IP: str = "your.server.ip.here"
    SERVER_PORT: int = 51820
    DNS_SERVERS: str = "1.1.1.1, 8.8.8.8"
    ALLOWED_IPS: str = "0.0.0.0/0"
    
    class Config:
        env_file = ".env"

settings = Settings()
