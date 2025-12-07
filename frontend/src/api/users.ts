import axios from "axios"

const API_URL = "http://localhost:8000/api/users"

const getAuthHeader = () => {
  const token = localStorage.getItem("access_token")
  return { Authorization: `Bearer ${token}` }
}

export const usersAPI = {
  createUser: (username: string) => axios.post(`${API_URL}/`, { username }, { headers: getAuthHeader() }),

  listUsers: () => axios.get(`${API_URL}/`, { headers: getAuthHeader() }),

  getUser: (userId: number) => axios.get(`${API_URL}/${userId}`, { headers: getAuthHeader() }),

  deleteUser: (userId: number) => axios.delete(`${API_URL}/${userId}`, { headers: getAuthHeader() }),
}
