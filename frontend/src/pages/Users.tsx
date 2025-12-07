"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usersAPI } from "../api/users"
import DeviceManager from "../components/DeviceManager"
import { UserPlus, Search, Trash2, Settings, User } from "lucide-react"

export default function Users() {
  const [users, setUsers] = useState([])
  const [newUsername, setNewUsername] = useState("")
  const [selectedUser, setSelectedUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const res = await usersAPI.listUsers()
      setUsers(res.data)
    } catch (error) {
      console.error("Failed to fetch users", error)
    }
  }

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await usersAPI.createUser(newUsername)
      setNewUsername("")
      fetchUsers()
    } catch (error) {
      console.error("Failed to create user", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteUser = async (userId: number) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await usersAPI.deleteUser(userId)
      fetchUsers()
    } catch (error) {
      console.error("Failed to delete user", error)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
          <p className="text-gray-500 mt-1">Manage VPN access and devices</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-blue-600" />
          Create New User
        </h2>
        <form onSubmit={handleCreateUser} className="flex gap-4">
          <div className="flex-1 relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Enter username (e.g. employee_john)"
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-70 flex items-center gap-2"
          >
            {isLoading ? "Creating..." : "Create User"}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {users.map((user: any) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-gray-100 p-3 rounded-full group-hover:bg-blue-50 transition-colors">
                    <User className="w-6 h-6 text-gray-500 group-hover:text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{user.username}</h3>
                    <p className="text-sm text-gray-500">Created: {new Date(user.created_at).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm"
                  >
                    <Settings className="w-4 h-4" />
                    Manage Devices
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {users.length === 0 && (
          <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No users found. Create one above to get started.</p>
          </div>
        )}
      </div>

      {selectedUser && <DeviceManager user={selectedUser} onClose={() => setSelectedUser(null)} />}
    </div>
  )
}
