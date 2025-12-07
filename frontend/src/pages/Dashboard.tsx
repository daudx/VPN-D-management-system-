"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { serverAPI } from "../api/server"
import { usersAPI } from "../api/users"
import { Activity, Shield, Users, Server } from "lucide-react"

export default function Dashboard() {
  const [status, setStatus] = useState<any>(null)
  const [logs, setLogs] = useState("")
  const [usersCount, setUsersCount] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statusRes = await serverAPI.getStatus()
        setStatus(statusRes.data)
        const logsRes = await serverAPI.getLogs()
        setLogs(logsRes.data.logs)
        const usersRes = await usersAPI.listUsers()
        setUsersCount(usersRes.data.length)
      } catch (error) {
        console.error("Failed to fetch dashboard data", error)
      }
    }
    fetchData()
    const interval = setInterval(fetchData, 10000)
    return () => clearInterval(interval)
  }, [])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={item} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-lg">
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h3 className="text-gray-500 font-medium">VPN Status</h3>
            <p className="text-2xl font-bold text-green-600">Active</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-gray-500 font-medium">Active Peers</h3>
            <p className="text-2xl font-bold text-gray-800">{status?.peers?.length || 0}</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Users className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <h3 className="text-gray-500 font-medium">Total Users</h3>
            <p className="text-2xl font-bold text-gray-800">{usersCount}</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Server className="w-5 h-5 text-gray-500" />
              System Status
            </h3>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">Live Updates</span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Interface</span>
              <span className="font-mono font-medium text-blue-600">wg0</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Port</span>
              <span className="font-mono font-medium text-blue-600">51820</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Public Key</span>
              <span className="font-mono text-xs text-gray-500 truncate w-32 md:w-auto">{status?.public_key || 'Loading...'}</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-800 text-gray-300">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-500" />
            Recent Logs
          </h3>
          <div className="font-mono text-xs space-y-1 h-48 overflow-y-auto custom-scrollbar opacity-80">
            {logs ? logs.split('\n').slice(-10).map((line, i) => (
              <div key={i} className="border-b border-white/5 pb-1 last:border-0">{line}</div>
            )) : (
              <div className="animate-pulse">Loading logs...</div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
