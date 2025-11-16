<template>
  <div class="attendance-container">
    <div class="page-header">
      <h1>✓ Mark Attendance</h1>
      <p>Record student attendance</p>
    </div>

    <!-- Class Selection -->
    <div class="card">
      <div class="card-header">Select Class</div>
      <div class="class-selection">
        <div class="form-group">
          <label class="form-label">Date</label>
          <input v-model="selectedDate" type="date" class="form-input" />
        </div>

        <div class="form-group">
          <label class="form-label">Class</label>
          <select v-model="selectedClass" class="form-select" @change="loadStudents">
            <option value="">Select Class</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
            <option value="4">Class 4</option>
            <option value="5">Class 5</option>
            <option value="6">Class 6</option>
            <option value="7">Class 7</option>
            <option value="8">Class 8</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Section</label>
          <select v-model="selectedSection" class="form-select" @change="loadStudents">
            <option value="">Select Section</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
            <option value="D">Section D</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Bulk Actions -->
    <div v-if="students.length > 0" class="card">
      <div class="card-header">Bulk Actions</div>
      <div class="bulk-actions">
        <button class="btn btn-success" @click="markAllAs('present')">
          Mark All Present
        </button>
        <button class="btn btn-danger" @click="markAllAs('absent')">
          Mark All Absent
        </button>
        <button class="btn btn-warning" @click="markAllAs('late')">
          Mark All Late
        </button>
      </div>
    </div>

    <!-- Attendance Stats -->
    <div v-if="students.length > 0" class="card">
      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-label">Total:</span>
          <span class="stat-value">{{ students.length }}</span>
        </div>
        <div class="stat-item success">
          <span class="stat-label">Present:</span>
          <span class="stat-value">{{ countByStatus('present') }}</span>
        </div>
        <div class="stat-item danger">
          <span class="stat-label">Absent:</span>
          <span class="stat-value">{{ countByStatus('absent') }}</span>
        </div>
        <div class="stat-item warning">
          <span class="stat-label">Late:</span>
          <span class="stat-value">{{ countByStatus('late') }}</span>
        </div>
        <div class="stat-item primary">
          <span class="stat-label">Attendance Rate:</span>
          <span class="stat-value">{{ attendancePercentage }}%</span>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <!-- Student Attendance List -->
    <div v-else-if="students.length > 0" class="card">
      <div class="card-header">Mark Attendance</div>
      
      <div class="attendance-list">
        <div
          v-for="student in students"
          :key="student.id"
          class="attendance-item"
        >
          <div class="student-info">
            <img
              v-if="student.photo"
              :src="getPhotoUrl(student.photo)"
              alt="Student photo"
              class="student-photo"
            />
            <div v-else class="student-photo-placeholder">
              {{ getInitials(student.name) }}
            </div>
            <div class="student-details">
              <div class="student-name">{{ student.name }}</div>
              <div class="student-id">{{ student.student_id }}</div>
            </div>
          </div>

          <div class="attendance-controls">
            <button
              class="btn-status"
              :class="{ active: attendance[student.id] === 'present' }"
              @click="markAttendance(student.id, 'present')"
            >
              <span class="status-icon">✓</span>
              Present
            </button>
            <button
              class="btn-status"
              :class="{ active: attendance[student.id] === 'absent' }"
              @click="markAttendance(student.id, 'absent')"
            >
              <span class="status-icon">✗</span>
              Absent
            </button>
            <button
              class="btn-status"
              :class="{ active: attendance[student.id] === 'late' }"
              @click="markAttendance(student.id, 'late')"
            >
              <span class="status-icon">⏰</span>
              Late
            </button>
          </div>

          <div class="note-section">
            <input
              v-model="notes[student.id]"
              type="text"
              class="form-input form-input-sm"
              placeholder="Add note (optional)"
            />
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button
          class="btn btn-primary btn-lg"
          @click="submitAttendance"
          :disabled="saving || !hasAnyAttendance"
        >
          {{ saving ? 'Saving...' : 'Save Attendance' }}
        </button>
      </div>
    </div>

    <div v-else-if="selectedClass && selectedSection" class="card">
      <div class="no-data">
        <p>No students found for Class {{ selectedClass }}{{ selectedSection }}</p>
      </div>
    </div>

    <div v-else class="card">
      <div class="no-data">
        <p>Please select a class and section to begin</p>
      </div>
    </div>

    <!-- Success Message -->
    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div>

    <!-- Error Message -->
    <div v-if="errorMessage" class="alert alert-error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useStudentsStore } from '@/stores/students'
import { useAttendanceStore } from '@/stores/attendance'
import { API_BASE_URL } from '@/config/api'

const studentsStore = useStudentsStore()
const attendanceStore = useAttendanceStore()

const selectedDate = ref(new Date().toISOString().split('T')[0])
const selectedClass = ref('')
const selectedSection = ref('')
const students = ref([])
const attendance = ref({})
const notes = ref({})
const loading = ref(false)
const saving = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const countByStatus = (status) => {
  return Object.values(attendance.value).filter(s => s === status).length
}

const attendancePercentage = computed(() => {
  const total = students.value.length
  if (total === 0) return 0
  const present = countByStatus('present')
  return ((present / total) * 100).toFixed(1)
})

const hasAnyAttendance = computed(() => {
  return Object.keys(attendance.value).length > 0
})

const loadStudents = async () => {
  if (!selectedClass.value || !selectedSection.value) {
    students.value = []
    return
  }

  try {
    loading.value = true
    await studentsStore.fetchStudents({
      class: selectedClass.value,
      section: selectedSection.value,
      per_page: 100
    })
    students.value = studentsStore.students
    
    // Initialize attendance state
    attendance.value = {}
    notes.value = {}
  } catch (error) {
    console.error('Failed to load students:', error)
    errorMessage.value = 'Failed to load students'
    setTimeout(() => errorMessage.value = '', 3000)
  } finally {
    loading.value = false
  }
}

const markAttendance = (studentId, status) => {
  attendance.value[studentId] = status
}

const markAllAs = (status) => {
  students.value.forEach(student => {
    attendance.value[student.id] = status
  })
}

const submitAttendance = async () => {
  try {
    saving.value = true
    successMessage.value = ''
    errorMessage.value = ''

    const attendanceRecords = Object.entries(attendance.value).map(([studentId, status]) => ({
      student_id: parseInt(studentId),
      status: status,
      note: notes.value[studentId] || null
    }))

    // Format according to backend API: { date, attendances: [...] }
    await attendanceStore.bulkMarkAttendance({
      date: selectedDate.value,
      attendances: attendanceRecords
    })

    successMessage.value = `Successfully saved attendance for ${attendanceRecords.length} students`
    
    // Reset after 3 seconds
    setTimeout(() => {
      successMessage.value = ''
      attendance.value = {}
      notes.value = {}
    }, 3000)

  } catch (error) {
    console.error('Failed to save attendance:', error)
    errorMessage.value = error.response?.data?.message || 'Failed to save attendance'
    setTimeout(() => errorMessage.value = '', 5000)
  } finally {
    saving.value = false
  }
}

const getPhotoUrl = (photo) => {
  if (photo.startsWith('http')) return photo
  return `${API_BASE_URL}/storage/${photo}`
}

const getInitials = (name) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// Clear messages after some time
watch([successMessage, errorMessage], () => {
  if (successMessage.value) {
    setTimeout(() => successMessage.value = '', 5000)
  }
  if (errorMessage.value) {
    setTimeout(() => errorMessage.value = '', 5000)
  }
})
</script>

<style scoped>
.attendance-container {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  font-size: 2rem;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #718096;
}

.class-selection {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.bulk-actions {
  display: flex;
  gap: 1rem;
}

.stats-row {
  display: flex;
  gap: 2rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 8px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat-label {
  font-size: 0.85rem;
  color: #718096;
  font-weight: 500;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
}

.stat-item.success .stat-value {
  color: #48bb78;
}

.stat-item.danger .stat-value {
  color: #f56565;
}

.stat-item.warning .stat-value {
  color: #ed8936;
}

.stat-item.primary .stat-value {
  color: #667eea;
}

.attendance-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.attendance-item {
  display: grid;
  grid-template-columns: 250px 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 8px;
  align-items: center;
}

.student-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.student-photo {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.student-photo-placeholder {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1rem;
}

.student-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.student-name {
  font-weight: 600;
  color: #2d3748;
}

.student-id {
  font-size: 0.85rem;
  color: #718096;
}

.attendance-controls {
  display: flex;
  gap: 0.5rem;
}

.btn-status {
  flex: 1;
  padding: 0.5rem 1rem;
  border: 2px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  color: #4a5568;
}

.btn-status:hover {
  border-color: #cbd5e0;
  background: #f7fafc;
}

.btn-status.active {
  font-weight: 600;
}

.btn-status.active:nth-child(1) {
  background: #c6f6d5;
  border-color: #48bb78;
  color: #22543d;
}

.btn-status.active:nth-child(2) {
  background: #fed7d7;
  border-color: #f56565;
  color: #742a2a;
}

.btn-status.active:nth-child(3) {
  background: #feebc8;
  border-color: #ed8936;
  color: #7c2d12;
}

.status-icon {
  font-size: 1.1rem;
}

.note-section {
  display: flex;
}

.form-input-sm {
  font-size: 0.9rem;
  padding: 0.5rem;
}

.form-actions {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
}

.btn-lg {
  padding: 1rem 3rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.no-data {
  text-align: center;
  padding: 3rem;
  color: #718096;
}

@media (max-width: 968px) {
  .attendance-item {
    grid-template-columns: 1fr;
  }
  
  .class-selection {
    grid-template-columns: 1fr;
  }
  
  .bulk-actions {
    flex-direction: column;
  }
}
</style>

