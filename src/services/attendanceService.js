import api from './api'
import { ENDPOINTS } from '@/config/api'

export const attendanceService = {
  async getAttendance(params = {}) {
    const response = await api.get(ENDPOINTS.ATTENDANCE, { params })
    return response.data
  },

  async markAttendance(data) {
    const response = await api.post(ENDPOINTS.ATTENDANCE, data)
    return response.data
  },

  async bulkMarkAttendance(data) {
    const response = await api.post(ENDPOINTS.ATTENDANCE_BULK, data)
    return response.data
  },

  async getAttendanceStats(params = {}) {
    const response = await api.get(ENDPOINTS.ATTENDANCE_STATS, { params })
    return response.data
  },

  async getTodayAttendance() {
    const response = await api.get(ENDPOINTS.ATTENDANCE_TODAY)
    return response.data
  },

  async getTodaySummary() {
    const response = await api.get(ENDPOINTS.ATTENDANCE_TODAY)
    return response.data
  },

  async getMonthlyAttendance(month, year) {
    const response = await api.get(ENDPOINTS.ATTENDANCE_MONTHLY, { 
      params: { month, year }
    })
    return response.data
  },

  async getMonthlyReport(year, month, classFilter = null) {
    const params = { year, month }
    if (classFilter) params.class = classFilter
    const response = await api.get(ENDPOINTS.ATTENDANCE_MONTHLY, { params })
    return response.data
  }
}

