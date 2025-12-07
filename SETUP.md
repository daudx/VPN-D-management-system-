# VPN Management App - Setup & Deployment Guide

This guide explains how to set up, run, and test the VPN Management application from scratch (e.g., after cloning the repository).

## 1. Prerequisites

Ensure you have the following installed on your machine:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (must be running)
- [Node.js](https://nodejs.org/) (for the frontend)
- [WireGuard Client](https://www.wireguard.com/install/) (for testing VPN connections)

## 2. Initial Setup (After Cloning)

### Backend Setup
The backend runs in a Docker container, which includes the PostgreSQL database and WireGuard service.

1.  **Configure Environment**:
    Make sure you have a `.env` file in the root directory. If not, create one:
    ```env
    # Backend
    DATABASE_URL=postgresql://vpnadmin:postgres@postgres:5432/vpndb
    SECRET_KEY=change_this_to_a_secure_key
    SERVER_PUBLIC_IP=192.168.1.102  # Replace with your local LAN IP (Run 'ipconfig' to find it)
    
    # Frontend
    REACT_APP_API_BASE_URL=http://localhost:8000
    ```

2.  **Build and Start Containers**:
    Open a terminal in the project root and run:
    ```bash
    docker compose up -d --build
    ```
    *This will start the Database, Backend (on port 8000), and WireGuard (on port 51820).*

### Frontend Setup
The frontend is a React app running locally (for development).

1.  **Install Dependencies**:
    Open a new terminal, navigate to the frontend folder, and install packages:
    ```bash
    cd frontend
    npm install
    ```

2.  **Start the Frontend**:
    ```bash
    npm run dev
    ```
    *The app will be accessible at `http://localhost:5173`.*

---

## 3. Usage & Testing Guide

### Login
- **URL**: `http://localhost:5173`
- **Email**: `admin@vpn.local`
- **Password**: `admin123`
*(Default admin account created automatically on first startup)*

### Creating a VPN User & Device
1.  Go to the **VPN Users** page.
2.  **Create User**: Enter a username (e.g., "Employee1") and click Create.
3.  **Manage Devices**: Find the new user in the list and click the green **"Manage Devices"** button.
4.  **Add Device**: In the popup, enter a device name (e.g., "Work Laptop") and click **"Add Device"**.
5.  **Download Config**: Click **"Download Config"** to save the `.conf` file.

### Testing the VPN Connection (Windows/Phone)
Since you are running the server locally, here is how to verify it works:

1.  **Open WireGuard Client**: Install the official application on your PC or Phone.
2.  **Import Tunnel**:
    - Click "Add Tunnel" -> "Import tunnel(s) from file".
    - Select the `.conf` file you just downloaded.
3.  **Activate**: Click "Activate".
4.  **Verify**:
    - Look at the "Status". It should say **Active**.
    - Look at "Transfer". You should see **received** and **sent** data increasing (e.g., `rx: 1.2 KiB, tx: 2.3 KiB`).
    - If you see data transfer, the handshake is successful, and the VPN is working!
