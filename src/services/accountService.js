import { generateAccountNumber, generateId } from '../utils/idGenerator';
import {
  getCustomers,
  getCustomerByEmail,
  getCustomerByAccountNumber,
  saveCustomers,
  updateCustomer,
} from './storageService';

/**
 * Register a new customer.
 * Returns { success, error, customer }
 */
export function registerCustomer({ fullName, email, phone, password }) {
  const existing = getCustomerByEmail(email);
  if (existing) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const customers = getCustomers();
  const accountNumber = generateAccountNumber(customers);

  const newCustomer = {
    id: generateId(),
    accountNumber,
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    password,
    balance: 0,
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  customers.push(newCustomer);
  saveCustomers(customers);

  return { success: true, customer: newCustomer };
}

/**
 * Authenticate a customer by email or account number + password.
 * Returns { success, error, customer }
 */
export function loginCustomer({ identifier, password }) {
  const byEmail = getCustomerByEmail(identifier);
  const byAccount = getCustomerByAccountNumber(identifier);
  const customer = byEmail || byAccount;

  if (!customer) {
    return { success: false, error: 'No account found with that email or account number.' };
  }
  if (customer.password !== password) {
    return { success: false, error: 'Incorrect password.' };
  }
  if (customer.status === 'inactive') {
    return { success: false, error: 'Your account has been deactivated. Please contact support.' };
  }

  return { success: true, customer };
}

/**
 * Update customer profile fields.
 * Returns { success, error, customer }
 */
export function updateProfile(customerId, updates) {
  const customers = getCustomers();
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) return { success: false, error: 'Customer not found.' };

  // Check email uniqueness if changing email
  if (updates.email && updates.email.toLowerCase() !== customer.email) {
    const conflict = getCustomerByEmail(updates.email);
    if (conflict) return { success: false, error: 'That email is already in use.' };
  }

  const updated = { ...customer, ...updates };
  if (updates.email) updated.email = updates.email.toLowerCase().trim();
  updateCustomer(updated);

  return { success: true, customer: updated };
}

/**
 * Toggle a customer's active/inactive status (admin use).
 */
export function toggleCustomerStatus(customerId) {
  const customers = getCustomers();
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) return { success: false, error: 'Customer not found.' };

  const updated = { ...customer, status: customer.status === 'active' ? 'inactive' : 'active' };
  updateCustomer(updated);
  return { success: true, customer: updated };
}

/**
 * Get a fresh copy of a customer from storage (after balance updates).
 */
export function getFreshCustomer(customerId) {
  const customers = getCustomers();
  return customers.find((c) => c.id === customerId) || null;
}
