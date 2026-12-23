// Local Storage keys
export const KEYS = {
  CUSTOMERS: 'bank_customers',
  TRANSACTIONS: 'bank_transactions',
  ADMIN: 'bank_admin',
  CURRENT_USER: 'bank_current_user',
};

// ─── Generic helpers ─────────────────────────────────────────────────────────

export function getItem(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key) {
  localStorage.removeItem(key);
}

// ─── Customers ────────────────────────────────────────────────────────────────

export function getCustomers() {
  return getItem(KEYS.CUSTOMERS) || [];
}

export function saveCustomers(customers) {
  setItem(KEYS.CUSTOMERS, customers);
}

export function getCustomerByEmail(email) {
  return getCustomers().find((c) => c.email.toLowerCase() === email.toLowerCase()) || null;
}

export function getCustomerByAccountNumber(accountNumber) {
  return getCustomers().find((c) => c.accountNumber === accountNumber) || null;
}

export function updateCustomer(updatedCustomer) {
  const customers = getCustomers().map((c) =>
    c.id === updatedCustomer.id ? updatedCustomer : c
  );
  saveCustomers(customers);
}

// ─── Transactions ─────────────────────────────────────────────────────────────

export function getTransactions() {
  return getItem(KEYS.TRANSACTIONS) || [];
}

export function saveTransactions(transactions) {
  setItem(KEYS.TRANSACTIONS, transactions);
}

export function addTransaction(transaction) {
  const transactions = getTransactions();
  transactions.unshift(transaction); // newest first
  saveTransactions(transactions);
}

export function getTransactionsByAccount(accountNumber) {
  return getTransactions().filter(
    (t) => t.senderAccount === accountNumber || t.receiverAccount === accountNumber
  );
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export function getAdmin() {
  return getItem(KEYS.ADMIN);
}

export function saveAdmin(admin) {
  setItem(KEYS.ADMIN, admin);
}

// ─── Current User Session ─────────────────────────────────────────────────────

export function getCurrentUser() {
  return getItem(KEYS.CURRENT_USER);
}

export function saveCurrentUser(user) {
  setItem(KEYS.CURRENT_USER, user);
}

export function clearCurrentUser() {
  removeItem(KEYS.CURRENT_USER);
}

// ─── Reset / Seed ─────────────────────────────────────────────────────────────

export function clearAllData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}
