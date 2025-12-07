import { Code2, Shield, Zap, Server, Download, GitBranch } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="text-blue-500" size={32} />
            <h1 className="text-2xl font-bold text-white">VPN Manager</h1>
          </div>
          <div className="text-slate-400 text-sm">Complete WireGuard Management Panel</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Enterprise-Grade VPN Management
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            A complete full-stack VPN management system built with FastAPI, React, PostgreSQL, and WireGuard. Manage
            users, devices, generate configurations, and monitor your VPN infrastructure.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <Code2 className="text-blue-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">Full-Stack Application</h3>
            <p className="text-slate-400">FastAPI backend, React frontend with Vite, PostgreSQL database</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <Shield className="text-green-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">WireGuard Integration</h3>
            <p className="text-slate-400">Automated key generation, peer management, and configuration</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <Zap className="text-yellow-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">Real-Time Monitoring</h3>
            <p className="text-slate-400">Live VPN status, connection logs, traffic statistics</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <Server className="text-purple-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">Admin Dashboard</h3>
            <p className="text-slate-400">Create users, manage devices, download configs with one click</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <Download className="text-orange-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">Config Generation</h3>
            <p className="text-slate-400">Automatic .conf file generation and download for all devices</p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition">
            <GitBranch className="text-cyan-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">JWT Authentication</h3>
            <p className="text-slate-400">Secure admin authentication with token-based authorization</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-blue-400 mb-2">Backend</h4>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>FastAPI</li>
                <li>SQLAlchemy</li>
                <li>PostgreSQL</li>
                <li>JWT Auth</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-400 mb-2">Frontend</h4>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>React 18</li>
                <li>TypeScript</li>
                <li>Axios</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-purple-400 mb-2">VPN</h4>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>WireGuard</li>
                <li>Key Management</li>
                <li>Peer Config</li>
                <li>Status Monitoring</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-400 mb-2">Deployment</h4>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>Docker</li>
                <li>Docker Compose</li>
                <li>Linux Server</li>
                <li>PostgreSQL 15</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Start */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Start Guide</h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold text-white">Backend Setup</h3>
              </div>
              <pre className="bg-slate-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
                {`cd backend
python -m venv venv
source venv/bin/activate  # or venv\\Scripts\\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000`}
              </pre>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold text-white">Database Setup</h3>
              </div>
              <pre className="bg-slate-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
                {`# Using Docker
docker run --name vpndb -e POSTGRES_PASSWORD=vpnpassword \\
  -e POSTGRES_DB=vpndb -d -p 5432:5432 postgres:15-alpine

# Initialize admin (from backend folder)
python scripts/init_db.py`}
              </pre>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold text-white">Frontend Setup</h3>
              </div>
              <pre className="bg-slate-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
                {`cd frontend
npm install
npm run dev`}
              </pre>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold text-white">Access Application</h3>
              </div>
              <div className="bg-slate-900 p-4 rounded text-sm space-y-2">
                <p className="text-slate-400">
                  Frontend: <span className="text-blue-400">http://localhost:5173</span>
                </p>
                <p className="text-slate-400">
                  Backend: <span className="text-blue-400">http://localhost:8000</span>
                </p>
                <p className="text-slate-400">
                  API Docs: <span className="text-blue-400">http://localhost:8000/docs</span>
                </p>
                <p className="text-slate-400">
                  Login: <span className="text-green-400">admin@vpn.local</span> /{" "}
                  <span className="text-green-400">admin123</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">API Endpoints</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-white">Authentication</h4>
              <p className="text-slate-400 text-sm">POST /api/auth/login | GET /api/auth/me | POST /api/auth/logout</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-white">Users</h4>
              <p className="text-slate-400 text-sm">POST /api/users | GET /api/users | DELETE /api/users/{"{id}"}</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-white">Devices</h4>
              <p className="text-slate-400 text-sm">
                POST /api/devices | GET /api/devices/{"{id}"}/config | DELETE /api/devices/{"{id}"}
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="font-semibold text-white">Server</h4>
              <p className="text-slate-400 text-sm">GET /api/server/status | GET /api/server/logs</p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-semibold text-white">Logging</h4>
              <p className="text-slate-400 text-sm">GET /api/logs/auth | GET /api/logs/vpn</p>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">User Management</h4>
                <p className="text-slate-400 text-sm">Create, delete, and manage VPN users</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">Device Management</h4>
                <p className="text-slate-400 text-sm">Add multiple devices per user with unique configs</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">Auto Key Generation</h4>
                <p className="text-slate-400 text-sm">Automated WireGuard key pair generation</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">Config Download</h4>
                <p className="text-slate-400 text-sm">One-click download of .conf files</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">Real-Time Status</h4>
                <p className="text-slate-400 text-sm">Monitor active connections and traffic</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <div>
                <h4 className="font-semibold text-white">Audit Logs</h4>
                <p className="text-slate-400 text-sm">Track all admin actions and VPN events</p>
              </div>
            </div>
          </div>
        </div>

        {/* Documentation */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Complete Documentation Included</h2>
          <p className="text-blue-100 mb-6">
            Full source code with detailed setup guide for VS Code, Docker configuration, database migrations, and
            deployment instructions.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
              View Files
            </button>
            <button className="border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white/10 transition">
              Read Docs
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p>VPN Management System • FastAPI + React + PostgreSQL + WireGuard</p>
          <p className="text-sm mt-2">Built with v0 • Ready for Production</p>
        </div>
      </footer>
    </div>
  )
}
