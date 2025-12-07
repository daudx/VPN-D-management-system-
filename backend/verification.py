import requests
import sys

BASE_URL = "http://localhost:8000/api"

def run_test():
    try:
        # 1. Login
        print("1. Logging in...")
        resp = requests.post(f"{BASE_URL}/auth/login", json={"email": "admin@vpn.local", "password": "admin123"})
        if resp.status_code != 200:
            print(f"Login failed: {resp.text}")
            sys.exit(1)
        token = resp.json()["access_token"]
        print(f"Token received: {token[:20]}...")
        
        # DEBUG: Decode token to see payload
        from jose import jwt
        from app.core.config import settings
        print(f"DEBUG: Secret First 3 chars: {settings.SECRET_KEY[:3]}")
        try:
             payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
             print(f"DEBUG: Token Payload: {payload}")
        except Exception as e:
             print(f"DEBUG: Token decode failed locally: {e}")

        headers = {"Authorization": f"Bearer {token}"}
        print("Login Success!")


        # 2. Create User
        print("2. Creating User...")
        username = "verify_user"
        # Check if exists first to avoid 400
        # For simplicity, we just try to create. 
        # If 400, we list users to find it.
        resp = requests.post(f"{BASE_URL}/users/", json={"username": username}, headers=headers)
        user_id = None
        if resp.status_code == 200:
            user_id = resp.json()["id"]
            print(f"User Created: {user_id}")
        elif resp.status_code == 400 and "already exists" in resp.text:
            print("User already exists, fetching list...")
            list_resp = requests.get(f"{BASE_URL}/users/", headers=headers)
            for u in list_resp.json():
                if u["username"] == username:
                    user_id = u["id"]
                    break
            print(f"Found existing user: {user_id}")
        else:
            print(f"Create User Failed: {resp.text}")
            sys.exit(1)

        # 3. Create Device
        print("3. Creating Device...")
        resp = requests.post(f"{BASE_URL}/devices/", json={"user_id": user_id, "device_name": "verify_device"}, headers=headers)
        device_id = None
        if resp.status_code == 200:
            device_id = resp.json()["id"]
            print(f"Device Created: {device_id}")
        else:
            print(f"Create Device Failed: {resp.text}")
            sys.exit(1)

        # 4. Download Config
        print("4. Downloading Config...")
        resp = requests.get(f"{BASE_URL}/devices/{device_id}/download", headers=headers)
        if resp.status_code == 200 and "[Interface]" in resp.text:
             print("SUCCESS: Config file retrieved!")
             print(resp.text[:100])
        else:
             print(f"Download Config Failed: {resp.status_code}")
             print(resp.text)
             sys.exit(1)

    except Exception as e:
        print(f"Test Exception: {e}")
        sys.exit(1)

if __name__ == "__main__":
    run_test()
