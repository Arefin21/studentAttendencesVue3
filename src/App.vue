<template>
  <div id="app" class="app-container">
    <nav v-if="authStore.isAuthenticated" class="navbar">
      <div class="nav-brand">
        <h1>📚 Student Attendance System</h1>
      </div>
      <div class="nav-links">
        <router-link to="/dashboard" class="nav-link">Dashboard</router-link>
        <router-link to="/students" class="nav-link">Students</router-link>
        <router-link to="/attendance" class="nav-link">Mark Attendance</router-link>
        <button @click="logout" class="btn-logout">Logout</button>
      </div>
      <div class="user-info">
        <span>{{ authStore.user?.name || 'User' }}</span>
      </div>
    </nav>

    <main class="main-content">
      <router-view />
    </main>

    <footer v-if="authStore.isAuthenticated" class="footer">
      <p>&copy; 2025 Student Attendance System. Built with Vue 3 + Laravel</p>
    </footer>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const logout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-brand h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.nav-links {
  display: flex;
  gap: 1rem;
  flex: 1;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: background 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
}

.btn-logout {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.3);
}

.user-info {
  font-size: 0.9rem;
}

.main-content {
  flex: 1;
  padding: 2rem;
  background: #f5f7fa;
}

.footer {
  background: #2d3748;
  color: white;
  text-align: center;
  padding: 1rem;
  font-size: 0.9rem;
}
</style>


