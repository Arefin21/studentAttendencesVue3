import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { attendanceService } from '@/services/attendanceService'

export const useAttendanceStore = defineStore('attendance', () => {
  const attendanceRecords = ref([])
  const stats = ref({
    total: 0,
    present: 0,
    absent: 0,
    late: 0
  })
  const monthlyData = ref([])
  const loading = ref(false)
  const error = ref(null)

  const attendancePercentage = computed(() => {
    if (stats.value.total === 0) return 0
    return ((stats.value.present / stats.value.total) * 100).toFixed(2)
  })

  async function fetchAttendance(params = {}) {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.getAttendance(params)
      attendanceRecords.value = data.data || data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch attendance'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function markAttendance(attendanceData) {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.markAttendance(attendanceData)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to mark attendance'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function bulkMarkAttendance(attendanceData) {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.bulkMarkAttendance(attendanceData)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to mark bulk attendance'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchStats(params = {}) {
    try {
      const data = await attendanceService.getAttendanceStats(params)
      stats.value = data.data || data.stats || {
        total: 0,
        present: 0,
        absent: 0,
        late: 0
      }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch stats'
      throw err
    }
  }

  async function fetchTodayAttendance() {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.getTodayAttendance()
      attendanceRecords.value = data.data || data
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch today attendance'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchTodaySummary() {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.getTodaySummary()
      
      // Handle different response formats
      if (data.data) {
        if (data.data.attendances) attendanceRecords.value = data.data.attendances
        if (data.data.stats) stats.value = data.data.stats
      }
      
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch today summary'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchMonthlyAttendance(year, month) {
    try {
      loading.value = true
      error.value = null
      const data = await attendanceService.getMonthlyAttendance(month, year)
      monthlyData.value = data.data || data
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch monthly attendance'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    attendanceRecords,
    stats,
    monthlyData,
    loading,
    error,
    attendancePercentage,
    fetchAttendance,
    markAttendance,
    bulkMarkAttendance,
    fetchStats,
    fetchTodayAttendance,
    fetchTodaySummary,
    fetchMonthlyAttendance
  }
})

