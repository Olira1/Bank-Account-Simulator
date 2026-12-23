/**
 * Generates a simple UUID-like unique ID
 */
export function generateId() {
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
}

/**
 * Generates a unique transaction ID with txn prefix
 */
export function generateTransactionId() {
  return 'TXN-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
}

/**
 * Generates the next account number based on existing customers.
 * Starts at 1000000001 and increments.
 */
export function generateAccountNumber(existingCustomers = []) {
  if (existingCustomers.length === 0) return '1000000001';
  const numbers = existingCustomers.map((c) => parseInt(c.accountNumber, 10));
  const max = Math.max(...numbers);
  return String(max + 1);
}
