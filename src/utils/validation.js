// Validation utility functions

export const validateName = (name) => {
  if (!name.trim()) {
    return 'Name is required';
  }
  if (!/^[A-Za-z\s]+$/.test(name.trim())) {
    return 'Name can only contain alphabets and spaces';
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters long';
  }
  return '';
};

export const validateUsername = (username) => {
  if (!username.trim()) {
    return 'Username is required';
  }
  if (!/^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/.test(username.trim())) {
    return 'Username can contain alphanumeric and special characters only';
  }
  if (username.trim().length < 3) {
    return 'Username must be at least 3 characters long';
  }
  return '';
};

export const validatePassword = (password, username = '') => {
  if (!password) {
    return 'Password is required';
  }
  if (!/^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/.test(password)) {
    return 'Password can contain alphanumeric and special characters only';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long';
  }
  if (username && password.toLowerCase() === username.toLowerCase()) {
    return 'Password cannot be the same as username';
  }
  return '';
};

export const validateConfirmPassword = (confirmPassword, password) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (confirmPassword !== password) {
    return 'Passwords do not match';
  }
  return '';
};

export const validateEmail = (email) => {
  if (!email.trim()) {
    return 'Email is required';
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validatePhone = (phone) => {
  if (!phone.trim()) {
    return 'Phone number is required';
  }
  // Allow country code + phone number format
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  if (!phoneRegex.test(phone.trim().replace(/\s/g, ''))) {
    return 'Please enter a valid phone number with country code';
  }
  return '';
};
