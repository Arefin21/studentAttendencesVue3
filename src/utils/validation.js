/**
 * Validation utility functions
 */

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isRequired = (value) => {
  return value !== null && value !== undefined && value !== ''
}

export const minLength = (value, min) => {
  return value && value.length >= min
}

export const maxLength = (value, max) => {
  return value && value.length <= max
}

export const isNumeric = (value) => {
  return !isNaN(value) && !isNaN(parseFloat(value))
}

export const validateStudentForm = (student) => {
  const errors = {}

  if (!isRequired(student.name)) {
    errors.name = 'Name is required'
  }

  if (!isRequired(student.student_id)) {
    errors.student_id = 'Student ID is required'
  }

  if (!isRequired(student.class)) {
    errors.class = 'Class is required'
  }

  if (!isRequired(student.section)) {
    errors.section = 'Section is required'
  }

  return errors
}


