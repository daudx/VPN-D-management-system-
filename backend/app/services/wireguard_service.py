import subprocess
import ipaddress
import os
from app.core.config import settings
from typing import Tuple

class WireGuardService:
    def __init__(self):
        self.interface = settings.WIREGUARD_INTERFACE
        self.config_path = settings.WIREGUARD_CONFIG_PATH
        self.server_ip = settings.SERVER_PUBLIC_IP
        self.server_port = settings.SERVER_PORT
        self.base_network = ipaddress.IPv4Network("10.0.0.0/24")
        self.allocated_ips = set()
        self._load_allocated_ips()
    
    def _load_allocated_ips(self):
        try:
            if os.path.exists(self.config_path):
                with open(self.config_path, 'r') as f:
                    for line in f:
                        if "AllowedIPs" in line:
                            # Line format: AllowedIPs = 10.0.0.2/32
                            ip_part = line.split("=")[1].strip()
                            # Handle multiple IPs if present
                            ips = [ip.strip() for ip in ip_part.split(",")]
                            for ip_cidr in ips:
                                ip = ip_cidr.split("/")[0]
                                try:
                                    self.allocated_ips.add(ipaddress.IPv4Address(ip))
                                except ValueError:
                                    pass
        except Exception:
            pass
    
    def get_server_public_key(self) -> str:
        try:
            with open("/etc/wireguard/publickey", "r") as f:
                return f.read().strip()
        except FileNotFoundError:
            return "SERVER_KEY_NOT_FOUND"

    def generate_key_pair(self) -> Tuple[str, str]:
        try:
            private_key = subprocess.check_output(["wg", "genkey"], text=True).strip()
            public_key = subprocess.check_output(
                f"echo {private_key} | wg pubkey",
                shell=True,
                text=True
            ).strip()
            return private_key, public_key
        except Exception as e:
            raise Exception(f"Failed to generate keys: {str(e)}")
    
    def allocate_ip(self) -> str:
        # Start from .2 because .1 is server
        for ip in self.base_network.hosts():
            if ip == ipaddress.IPv4Address("10.0.0.1"):
                continue
            if ip not in self.allocated_ips:
                self.allocated_ips.add(ip)
                return str(ip)
        raise Exception("No available IPs")
    
    def generate_config(self, private_key: str, assigned_ip: str) -> str:
        server_pub_key = self.get_server_public_key()
        config = f"""[Interface]
PrivateKey = {private_key}
Address = {assigned_ip}/32
DNS = {settings.DNS_SERVERS}

[Peer]
PublicKey = {server_pub_key}
Endpoint = {self.server_ip}:{self.server_port}
AllowedIPs = {settings.ALLOWED_IPS}
PersistentKeepalive = 25
"""
        return config
    
    def add_peer(self, public_key: str, assigned_ip: str):
        try:
            # 1. Add to running interface
            subprocess.run([
                "wg", "set", self.interface,
                "peer", public_key,
                "allowed-ips", f"{assigned_ip}/32"
            ], check=True)
            
            # 2. Persist to config file
            with open(self.config_path, "a") as f:
                f.write(f"\n[Peer]\nPublicKey = {public_key}\nAllowedIPs = {assigned_ip}/32\n")
                
        except Exception as e:
            raise Exception(f"Failed to add peer: {str(e)}")
    
    def remove_peer(self, public_key: str):
        try:
            # 1. Remove from running interface
            subprocess.run([
                "wg", "set", self.interface,
                "peer", public_key,
                "remove"
            ], check=True)
            
            # 2. Remove from config file (read, filter, write)
            if os.path.exists(self.config_path):
                with open(self.config_path, "r") as f:
                    lines = f.readlines()
                
                new_lines = []
                skip = False
                for line in lines:
                    if line.strip() == "[Peer]":
                        skip = False # Start of a new peer block, reset skip tentatively
                        # We need to peek ahead or buffer to identify the key.
                        # Easier approach: Read the whole file as blocks.
                        pass
                
                # Simple line-based parser for removal is risky. 
                # Better approach: Read, identify block with the specific public key, skip that block.
                
                content = "".join(lines)
                peers = content.split("[Peer]")
                header = peers[0]
                kept_peers = []
                
                for peer_block in peers[1:]:
                    if f"PublicKey = {public_key}" in peer_block:
                        continue # Skip this block
                    kept_peers.append(peer_block)
                
                with open(self.config_path, "w") as f:
                    f.write(header)
                    for p in kept_peers:
                        f.write(f"[Peer]{p}")

        except Exception as e:
            raise Exception(f"Failed to remove peer: {str(e)}")
    
    def get_status(self):
        try:
            output = subprocess.check_output(["wg", "show", self.interface], text=True)
            lines = output.split('\n')
            
            active_peers = 0
            bytes_in = 0
            bytes_out = 0
            
            # Parse wg show output
            # interface: wg0
            #   public key: ...
            # peer: ...
            #   transfer: ...
            
            for line in lines:
                if line.strip().startswith("peer:"):
                    active_peers += 1
                if "transfer:" in line:
                    parts = line.split()
                    # transfer: 1.25 KiB received, 420 B sent
                    # This format varies slightly by version, but usually:
                    # transfer: <rx> <unit> received, <tx> <unit> sent
                    # Simplification: just count peers for now or use regex if needed
                    pass
            
            # For bytes, we might need more robust parsing, but let's stick to basic counts
            return {
                "status": "running",
                "active_peers": active_peers,
                "bytes_in": 0, # Placeholder
                "bytes_out": 0, # Placeholder
                "uptime": "Active"
            }
        except Exception as e:
            return {
                "status": "stopped",
                "active_peers": 0,
                "bytes_in": 0,
                "bytes_out": 0,
                "uptime": str(e)
            }
    
    def get_logs(self):
        # journalctl might not work in container. 
        # Check dmesg or just return a static message if not available.
        try:
             # Try reading from a log file if we configured one, or just dmesg
             result = subprocess.check_output("dmesg | grep wireguard | tail -n 20", shell=True, text=True)
             return result
        except Exception:
            return "Logs unavailable (container limitations)"
