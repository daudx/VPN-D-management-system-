import axios from "axios"

const API_URL = "http://localhost:8000/api/auth"

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}/login`, { email, password })
    localStorage.setItem("access_token", response.data.access_token)
    return response.data
  },

  logout: async () => {
    localStorage.removeItem("access_token")
    return axios.post(`${API_URL}/logout`)
  },

  getCurrentAdmin: async (token: string) => {
    return axios.get(`${API_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  },
}
