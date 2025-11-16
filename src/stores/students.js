import { defineStore } from 'pinia'
import { ref } from 'vue'
import { studentService } from '@/services/studentService'

export const useStudentsStore = defineStore('students', () => {
  const students = ref([])
  const currentStudent = ref(null)
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0
  })
  const loading = ref(false)
  const error = ref(null)

  async function fetchStudents(params = {}) {
    try {
      loading.value = true
      error.value = null
      const data = await studentService.getStudents(params)
      
      // Handle Laravel pagination format
      if (data.data) {
        students.value = data.data
        pagination.value = {
          current_page: data.current_page,
          last_page: data.last_page,
          per_page: data.per_page,
          total: data.total
        }
      } else {
        students.value = data
      }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch students'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchStudent(id) {
    try {
      loading.value = true
      error.value = null
      const data = await studentService.getStudent(id)
      currentStudent.value = data.data || data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch student'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createStudent(studentData) {
    try {
      loading.value = true
      error.value = null
      const data = await studentService.createStudent(studentData)
      await fetchStudents()
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to create student'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateStudent(id, studentData) {
    try {
      loading.value = true
      error.value = null
      const data = await studentService.updateStudent(id, studentData)
      await fetchStudents()
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to update student'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteStudent(id) {
    try {
      loading.value = true
      error.value = null
      await studentService.deleteStudent(id)
      await fetchStudents()
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete student'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    students,
    currentStudent,
    pagination,
    loading,
    error,
    fetchStudents,
    fetchStudent,
    createStudent,
    updateStudent,
    deleteStudent
  }
})


