export const API_BASE_URL ='http://localhost:8000'
export const API_URL = `${API_BASE_URL}/api`

export const ENDPOINTS = {
  // Auth
  LOGIN: '/login',
  LOGOUT: '/logout',
  REGISTER: '/register',
  USER: '/me',  // Updated to match backend
  
  // Students
  STUDENTS: '/students',
  STUDENT: (id) => `/students/${id}`,
  
  // Attendance
  ATTENDANCES: '/attendances',  // Updated to match backend
  ATTENDANCE: '/attendances',
  ATTENDANCE_BULK: '/attendances/bulk',  // Updated to match backend
  ATTENDANCE_TODAY: '/attendances/today-summary',  // Updated to match backend
  ATTENDANCE_STATS: '/attendances/stats-by-date',  // Updated to match backend
  ATTENDANCE_MONTHLY: '/attendances/monthly-report',  // Updated to match backend
}

