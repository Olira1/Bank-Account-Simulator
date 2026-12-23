/**
 * Format a number as ETB currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency: 'ETB',
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format an ISO date string to a readable date/time
 */
export function formatDateTime(isoString) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

/**
 * Format an ISO date string to a readable date only
 */
export function formatDate(isoString) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(new Date(isoString));
}

/**
 * Mask account number for display, e.g. ****0001
 */
export function maskAccountNumber(accountNumber) {
  if (!accountNumber) return '';
  return '*'.repeat(accountNumber.length - 4) + accountNumber.slice(-4);
}
