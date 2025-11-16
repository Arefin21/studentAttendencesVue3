<template>
  <div class="dashboard-container">
    <div class="page-header">
      <h1>📊 Dashboard</h1>
      <p>Overview of today's attendance</p>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <div v-else>
      <!-- Stats Cards -->
      <div class="grid grid-cols-4">
        <div class="stat-card primary">
          <div class="stat-value">{{ stats.total }}</div>
          <div class="stat-label">Total Students</div>
        </div>
        <div class="stat-card success">
          <div class="stat-value">{{ stats.present }}</div>
          <div class="stat-label">Present</div>
        </div>
        <div class="stat-card warning">
          <div class="stat-value">{{ stats.late }}</div>
          <div class="stat-label">Late</div>
        </div>
        <div class="stat-card danger">
          <div class="stat-value">{{ stats.absent }}</div>
          <div class="stat-label">Absent</div>
        </div>
      </div>

      <!-- Attendance Percentage -->
      <div class="card">
        <div class="card-header">Today's Attendance Rate</div>
        <div class="attendance-rate">
          <div class="percentage-circle">
            <div class="percentage-value">{{ attendancePercentage }}%</div>
          </div>
          <div class="percentage-label">
            {{ stats.present }} out of {{ stats.total }} students present
          </div>
        </div>
      </div>

      <!-- Monthly Attendance Chart -->
      <div class="card">
        <div class="card-header">Monthly Attendance Trends</div>
        <div class="chart-container">
          <Line v-if="chartData.labels.length" :data="chartData" :options="chartOptions" />
          <p v-else class="no-data">No attendance data available for this month</p>
        </div>
      </div>

      <!-- Recent Attendance Records -->
      <div class="card">
        <div class="card-header">Today's Attendance Summary by Class</div>
        <div v-if="todayAttendance.length > 0">
          <table class="table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Section</th>
                <th>Total</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Late</th>
                <th>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in classSummary" :key="`${record.class}-${record.section}`">
                <td>{{ record.class }}</td>
                <td>{{ record.section }}</td>
                <td>{{ record.total }}</td>
                <td><span class="badge badge-present">{{ record.present }}</span></td>
                <td><span class="badge badge-absent">{{ record.absent }}</span></td>
                <td><span class="badge badge-late">{{ record.late }}</span></td>
                <td>
                  <strong>{{ record.percentage }}%</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="no-data">No attendance records for today</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAttendanceStore } from '@/stores/attendance'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const attendanceStore = useAttendanceStore()
const loading = ref(true)
const todayAttendance = ref([])
const monthlyData = ref([])

const stats = computed(() => attendanceStore.stats)
const attendancePercentage = computed(() => {
  if (stats.value.total === 0) return 0
  return ((stats.value.present / stats.value.total) * 100).toFixed(1)
})

const classSummary = computed(() => {
  const summary = {}
  
  todayAttendance.value.forEach(record => {
    const key = `${record.class}-${record.section}`
    if (!summary[key]) {
      summary[key] = {
        class: record.class,
        section: record.section,
        total: 0,
        present: 0,
        absent: 0,
        late: 0
      }
    }
    
    summary[key].total++
    if (record.status === 'present') summary[key].present++
    if (record.status === 'absent') summary[key].absent++
    if (record.status === 'late') summary[key].late++
  })
  
  return Object.values(summary).map(item => ({
    ...item,
    percentage: item.total > 0 ? ((item.present / item.total) * 100).toFixed(1) : 0
  }))
})

const chartData = computed(() => {
  if (!monthlyData.value.length) {
    return { labels: [], datasets: [] }
  }

  const labels = monthlyData.value.map(d => d.date || d.day)
  const presentData = monthlyData.value.map(d => d.present || 0)
  const absentData = monthlyData.value.map(d => d.absent || 0)
  const lateData = monthlyData.value.map(d => d.late || 0)

  return {
    labels,
    datasets: [
      {
        label: 'Present',
        data: presentData,
        borderColor: '#48bb78',
        backgroundColor: 'rgba(72, 187, 120, 0.1)',
        tension: 0.4
      },
      {
        label: 'Absent',
        data: absentData,
        borderColor: '#f56565',
        backgroundColor: 'rgba(245, 101, 101, 0.1)',
        tension: 0.4
      },
      {
        label: 'Late',
        data: lateData,
        borderColor: '#ed8936',
        backgroundColor: 'rgba(237, 137, 54, 0.1)',
        tension: 0.4
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top'
    },
    title: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
}

onMounted(async () => {
  try {
    loading.value = true
    
    // Fetch today's summary - backend returns summary stats
    const todayData = await attendanceStore.fetchTodaySummary()
    
    // Handle different response formats from backend
    if (todayData.data) {
      if (Array.isArray(todayData.data)) {
        todayAttendance.value = todayData.data
      } else if (todayData.data.attendances) {
        todayAttendance.value = todayData.data.attendances
      }
      
      // If backend returns stats in the response
      if (todayData.data.stats) {
        attendanceStore.stats = todayData.data.stats
      }
    } else if (Array.isArray(todayData)) {
      todayAttendance.value = todayData
    }
    
    // Fetch stats by date if not already included
    await attendanceStore.fetchStats({
      date: new Date().toISOString().split('T')[0]
    })
    
    // Fetch monthly data
    const currentMonth = new Date().getMonth() + 1
    const currentYear = new Date().getFullYear()
    const monthData = await attendanceStore.fetchMonthlyAttendance(currentYear, currentMonth)
    
    // Handle monthly data format
    monthlyData.value = monthData.data || monthData.report || monthData || []
    
  } catch (error) {
    console.error('Failed to load dashboard data:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.dashboard-container {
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

.attendance-rate {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2rem 0;
}

.percentage-circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.percentage-value {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
}

.percentage-label {
  font-size: 1.1rem;
  color: #4a5568;
}

.chart-container {
  height: 300px;
  padding: 1rem 0;
}

.no-data {
  text-align: center;
  color: #718096;
  padding: 2rem;
}
</style>

