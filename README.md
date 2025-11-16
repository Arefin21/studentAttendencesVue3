# Student Attendance System - Vue 3 Frontend

A modern Vue 3 SPA for managing student attendance with real-time statistics and reporting.

## Features

- **Student Management**: Browse, search, and filter students by class
- **Attendance Recording**: Bulk attendance marking with real-time percentage calculations
- **Dashboard**: Visual charts and statistics for attendance monitoring
- **Authentication**: Laravel Sanctum token-based authentication

## Tech Stack

- Vue 3 (Composition API)
- Vue Router 4
- Pinia (State Management)
- Chart.js (Data Visualization)
- Axios (HTTP Client)
- Vite (Build Tool)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (if needed):
Edit `src/config/api.js` to point to your Laravel backend

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # Static assets and styles
├── components/      # Reusable Vue components
├── views/          # Page components
├── stores/         # Pinia stores
├── services/       # API services
├── router/         # Vue Router configuration
└── utils/          # Utility functions
```

## API Configuration

The application expects the Laravel backend to be running at `http://localhost:8000`.
You can modify this in `vite.config.js` or `src/config/api.js`.

## Authentication

This application uses Laravel Sanctum for authentication. Make sure your Laravel backend has Sanctum properly configured.


"# studentAttendencesVue3" 
