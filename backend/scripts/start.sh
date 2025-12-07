#!/bin/bash
set -e

# Create wireguard directory
mkdir -p /etc/wireguard

# Check if keys exist, generate if not
if [ ! -f /etc/wireguard/privatekey ]; then
    echo "Generating server keys..."
    wg genkey | tee /etc/wireguard/privatekey | wg pubkey > /etc/wireguard/publickey
fi

PRIVATE_KEY=$(cat /etc/wireguard/privatekey)

# Create init config if not exists
if [ ! -f /etc/wireguard/wg0.conf ]; then
    echo "Creating default WireGuard config..."
    echo "[Interface]
PrivateKey = $PRIVATE_KEY
Address = 10.0.0.1/24
ListenPort = 51820
SaveConfig = false
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE
" > /etc/wireguard/wg0.conf
fi

# Start WireGuard
# We use || true because on some Docker environments (like Windows without WSL2 kernel integration) this might fail,
# but we want the API to still start so we can debug.
echo "Starting WireGuard interface..."
wg-quick up wg0 || echo "WARNING: Failed to start WireGuard interface. Ensure Docker has NET_ADMIN capability."

# Start the application
exec uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
