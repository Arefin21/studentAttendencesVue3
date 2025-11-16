/**
 * Date utility functions
 */

export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export const formatDateTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const getToday = () => {
  return new Date().toISOString().split('T')[0]
}

export const getCurrentMonth = () => {
  return new Date().getMonth() + 1
}

export const getCurrentYear = () => {
  return new Date().getFullYear()
}

export const getMonthName = (month) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  return months[month - 1] || ''
}

export const getDaysInMonth = (month, year) => {
  return new Date(year, month, 0).getDate()
}


