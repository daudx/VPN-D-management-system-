"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { devicesAPI } from "../api/devices"
import { Laptop, Download, Trash2, Smartphone, Plus, X } from "lucide-react"

interface DeviceManagerProps {
  user: any
  onClose: () => void
}

export default function DeviceManager({ user, onClose }: DeviceManagerProps) {
  const [devices, setDevices] = useState([])
  const [deviceName, setDeviceName] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchDevices()
  }, [user.id])

  const fetchDevices = async () => {
    try {
      const res = await devicesAPI.getUserDevices(user.id)
      setDevices(res.data)
    } catch (error) {
      console.error("Failed to fetch devices", error)
    }
  }

  const handleCreateDevice = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await devicesAPI.createDevice(user.id, deviceName)
      setDeviceName("")
      fetchDevices()
    } catch (error) {
      console.error("Failed to create device", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteDevice = async (deviceId: number) => {
    if (!confirm("Revoke this device? The user will no longer be able to connect.")) return;
    try {
      await devicesAPI.deleteDevice(deviceId)
      fetchDevices()
    } catch (error) {
      console.error("Failed to delete device", error)
    }
  }

  const handleDownloadConfig = async (deviceId: number) => {
    try {
      const res = await devicesAPI.downloadConfig(deviceId)
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `config-${deviceId}.conf`)
      document.body.appendChild(link)
      link.click()
    } catch (error) {
      console.error("Failed to download config", error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Manage Devices</h2>
            <p className="text-sm text-gray-500">For user: <span className="font-semibold text-blue-600">{user.username}</span></p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <form onSubmit={handleCreateDevice} className="mb-8 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
            <label className="text-xs font-bold text-blue-600 uppercase mb-2 block">Add New Device</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Laptop className="absolute left-3 top-2.5 w-5 h-5 text-blue-300" />
                <input
                  type="text"
                  value={deviceName}
                  onChange={(e) => setDeviceName(e.target.value)}
                  placeholder="Device Name (e.g. Work MacBook)"
                  className="w-full pl-10 pr-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2 disabled:opacity-70"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </form>

          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
              {devices.map((device: any) => (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="border border-gray-100 p-4 rounded-xl hover:border-blue-200 transition-colors bg-white group shadow-sm flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-100 p-3 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors text-gray-500">
                      {device.device_name.toLowerCase().includes('phone') ? <Smartphone className="w-6 h-6" /> : <Laptop className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{device.device_name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{device.assigned_ip}</span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownloadConfig(device.id)}
                      className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition flex items-center gap-2 shadow-sm font-medium"
                      title="Download Configuration"
                    >
                      <Download className="w-4 h-4" />
                      Config
                    </button>
                    <button
                      onClick={() => handleDeleteDevice(device.id)}
                      className="bg-white border border-gray-200 text-gray-400 px-3 py-2 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 transition shadow-sm"
                      title="Delete Device"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {devices.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p>No devices connected yet.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
