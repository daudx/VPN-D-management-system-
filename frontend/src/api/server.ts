import axios from "axios"

const API_URL = "http://localhost:8000/api/server"

const getAuthHeader = () => {
  const token = localStorage.getItem("access_token")
  return { Authorization: `Bearer ${token}` }
}

export const serverAPI = {
  getStatus: () => axios.get(`${API_URL}/status`, { headers: getAuthHeader() }),

  getLogs: () => axios.get(`${API_URL}/logs`, { headers: getAuthHeader() }),
}
