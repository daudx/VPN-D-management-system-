
FROM python:3.11-slim AS backend

WORKDIR /app

COPY backend/requirements.txt .
RUN apt-get update && apt-get install -y --no-install-recommends wireguard-tools iptables iproute2 && rm -rf /var/lib/apt/lists/*
RUN pip install --upgrade pip
RUN pip install -r requirements.txt

COPY backend/ .
RUN chmod +x scripts/start.sh

EXPOSE 8000
EXPOSE 51820/udp

CMD ["./scripts/start.sh"]


FROM node:18-alpine AS frontend

WORKDIR /app


COPY frontend/package.json frontend/package-lock.json ./
RUN npm install


COPY frontend/ .


EXPOSE 5173

CMD ["npm", "run", "dev"]
