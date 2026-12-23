/**
 * Validate email format
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate phone — 10 digits
 */
export function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}

/**
 * Validate a positive monetary amount
 */
export function isPositiveAmount(value) {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
}

/**
 * Validate password minimum length
 */
export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

/**
 * Validate full name minimum length
 */
export function isValidName(name) {
  return typeof name === 'string' && name.trim().length >= 2;
}

/**
 * Returns an error message string or null for a registration form
 */
export function validateRegistration({ fullName, email, phone, password, confirmPassword }) {
  if (!isValidName(fullName)) return 'Full name must be at least 2 characters.';
  if (!isValidEmail(email)) return 'Please enter a valid email address.';
  if (!isValidPhone(phone)) return 'Phone number must be exactly 10 digits.';
  if (!isValidPassword(password)) return 'Password must be at least 6 characters.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return null;
}
