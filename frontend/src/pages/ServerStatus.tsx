"use client"

import { useState, useEffect } from "react"
import { serverAPI } from "../api/server"

export default function ServerStatus() {
  const [status, setStatus] = useState(null)
  const [logs, setLogs] = useState("")

  useEffect(() => {
    fetchStatus()
  }, [])

  const fetchStatus = async () => {
    try {
      const [statusRes, logsRes] = await Promise.all([serverAPI.getStatus(), serverAPI.getLogs()])
      setStatus(statusRes.data)
      setLogs(logsRes.data.logs)
    } catch (error) {
      console.error("Failed to fetch status", error)
    }
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Server Status</h1>

      {status && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500 mb-2">Status</p>
            <p className="text-2xl font-bold text-green-600">{status.status}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500 mb-2">Active Peers</p>
            <p className="text-2xl font-bold text-blue-600">{status.active_peers}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500 mb-2">Bytes In</p>
            <p className="text-2xl font-bold">{(status.bytes_in / 1024 / 1024).toFixed(2)} MB</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500 mb-2">Bytes Out</p>
            <p className="text-2xl font-bold">{(status.bytes_out / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Logs</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-auto max-h-96">{logs}</pre>
      </div>

      <button onClick={fetchStatus} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Refresh
      </button>
    </div>
  )
}
