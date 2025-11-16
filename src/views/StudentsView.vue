<template>
  <div class="students-container">
    <div class="page-header">
      <h1>👨‍🎓 Students</h1>
      <p>Manage student records</p>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="filters">
        <div class="filter-group">
          <input
            v-model="filters.search"
            type="text"
            class="form-input"
            placeholder="Search by name or student ID..."
            @input="handleSearch"
          />
        </div>

        <div class="filter-group">
          <select v-model="filters.class" class="form-select" @change="handleFilter">
            <option value="">All Classes</option>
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

        <div class="filter-group">
          <select v-model="filters.section" class="form-select" @change="handleFilter">
            <option value="">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
            <option value="D">Section D</option>
          </select>
        </div>

        <div class="filter-group">
          <button class="btn btn-secondary" @click="resetFilters">Reset</button>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="studentsStore.loading" class="loading">
      <div class="spinner"></div>
    </div>

    <!-- Students Table -->
    <div v-else class="card">
      <div class="card-header">
        <span>Student List ({{ studentsStore.pagination.total }} total)</span>
      </div>

      <div v-if="studentsStore.students.length > 0">
        <table class="table">
          <thead>
            <tr>
              <th>Photo</th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Section</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in studentsStore.students" :key="student.id">
              <td>
                <img
                  v-if="student.photo"
                  :src="getPhotoUrl(student.photo)"
                  alt="Student photo"
                  class="student-photo"
                />
                <div v-else class="student-photo-placeholder">
                  {{ getInitials(student.name) }}
                </div>
              </td>
              <td><strong>{{ student.student_id }}</strong></td>
              <td>{{ student.name }}</td>
              <td>{{ student.class }}</td>
              <td>{{ student.section }}</td>
              <td>
                <button class="btn btn-secondary btn-sm" @click="viewStudent(student)">
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="pagination">
          <button
            @click="goToPage(studentsStore.pagination.current_page - 1)"
            :disabled="studentsStore.pagination.current_page === 1"
          >
            Previous
          </button>
          
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="goToPage(page)"
            :class="{ active: page === studentsStore.pagination.current_page }"
          >
            {{ page }}
          </button>
          
          <button
            @click="goToPage(studentsStore.pagination.current_page + 1)"
            :disabled="studentsStore.pagination.current_page === studentsStore.pagination.last_page"
          >
            Next
          </button>
        </div>
      </div>

      <div v-else class="no-data">
        <p>No students found</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStudentsStore } from '@/stores/students'
import { API_BASE_URL } from '@/config/api'

const studentsStore = useStudentsStore()

const filters = ref({
  search: '',
  class: '',
  section: '',
  page: 1
})

const visiblePages = computed(() => {
  const current = studentsStore.pagination.current_page
  const last = studentsStore.pagination.last_page
  const pages = []
  
  for (let i = Math.max(1, current - 2); i <= Math.min(last, current + 2); i++) {
    pages.push(i)
  }
  
  return pages
})

const handleSearch = () => {
  filters.value.page = 1
  loadStudents()
}

const handleFilter = () => {
  filters.value.page = 1
  loadStudents()
}

const resetFilters = () => {
  filters.value = {
    search: '',
    class: '',
    section: '',
    page: 1
  }
  loadStudents()
}

const goToPage = (page) => {
  filters.value.page = page
  loadStudents()
}

const loadStudents = async () => {
  const params = {
    page: filters.value.page,
    search: filters.value.search || undefined,
    class: filters.value.class || undefined,
    section: filters.value.section || undefined
  }
  
  await studentsStore.fetchStudents(params)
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

const viewStudent = (student) => {
  alert(`Viewing student: ${student.name}\nStudent ID: ${student.student_id}\nClass: ${student.class}${student.section}`)
}

onMounted(() => {
  loadStudents()
})
</script>

<style scoped>
.students-container {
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

.filters {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-group {
  flex: 1;
  min-width: 200px;
}

.student-photo {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.student-photo-placeholder {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.9rem;
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
}

.no-data {
  text-align: center;
  padding: 3rem;
  color: #718096;
}

.no-data p {
  font-size: 1.1rem;
}
</style>


