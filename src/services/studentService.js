import api from './api'
import { ENDPOINTS } from '@/config/api'

export const studentService = {
  async getStudents(params = {}) {
    const response = await api.get(ENDPOINTS.STUDENTS, { params })
    return response.data
  },

  async getStudent(id) {
    const response = await api.get(ENDPOINTS.STUDENT(id))
    return response.data
  },

  async createStudent(data) {
    const response = await api.post(ENDPOINTS.STUDENTS, data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },

  async updateStudent(id, data) {
    const response = await api.post(ENDPOINTS.STUDENT(id), data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },

  async deleteStudent(id) {
    const response = await api.delete(ENDPOINTS.STUDENT(id))
    return response.data
  }
}


