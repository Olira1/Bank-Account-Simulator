/**
 * Format a number as ETB currency.
 * Falls back to manual formatting if the browser doesn't support ETB.
 */
export function formatCurrency(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return 'ETB 0.00';
  try {
    const formatted = new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
    // Some browsers render "ETB" prefix, some render "Br" — normalise to "ETB"
    return formatted.replace(/^Br\s?/, 'ETB ');
  } catch {
    return 'ETB ' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
}

/**
 * Format an ISO date string to a readable date/time.
 */
export function formatDateTime(isoString) {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year:   'numeric',
      month:  'short',
      day:    '2-digit',
      hour:   '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

/**
 * Format an ISO date string to a readable date only.
 */
export function formatDate(isoString) {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year:  'numeric',
      month: 'short',
      day:   '2-digit',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

/**
 * Mask account number for display, e.g. ****0001
 */
export function maskAccountNumber(accountNumber) {
  if (!accountNumber) return '';
  return '*'.repeat(Math.max(0, accountNumber.length - 4)) + accountNumber.slice(-4);
}
