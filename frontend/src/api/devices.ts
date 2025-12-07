import axios from "axios"

const API_URL = "http://localhost:8000/api/devices"

const getAuthHeader = () => {
  const token = localStorage.getItem("access_token")
  return { Authorization: `Bearer ${token}` }
}

export const devicesAPI = {
  createDevice: (userId: number, deviceName: string) =>
    axios.post(`${API_URL}/`, { user_id: userId, device_name: deviceName }, { headers: getAuthHeader() }),

  getUserDevices: (userId: number) => axios.get(`${API_URL}/user/${userId}`, { headers: getAuthHeader() }),

  getConfig: (deviceId: number) => axios.get(`${API_URL}/${deviceId}/config`, { headers: getAuthHeader() }),

  downloadConfig: (deviceId: number) =>
    axios.get(`${API_URL}/${deviceId}/download`, { headers: getAuthHeader(), responseType: "blob" }),

  deleteDevice: (deviceId: number) => axios.delete(`${API_URL}/${deviceId}`, { headers: getAuthHeader() }),
}
