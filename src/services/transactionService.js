import { generateTransactionId } from '../utils/idGenerator';
import {
  addTransaction,
  getCustomerByAccountNumber,
  updateCustomer,
} from './storageService';

/**
 * Deposit money into an account.
 * Returns { success, error, transaction }
 */
export function deposit(customer, amount) {
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return { success: false, error: 'Deposit amount must be a positive number.' };
  }

  const newBalance = customer.balance + parsedAmount;
  const updatedCustomer = { ...customer, balance: newBalance };
  updateCustomer(updatedCustomer);

  const transaction = {
    id: generateTransactionId(),
    senderAccount: customer.accountNumber,
    receiverAccount: null,
    type: 'deposit',
    amount: parsedAmount,
    description: 'Cash deposit',
    status: 'completed',
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  addTransaction(transaction);

  return { success: true, transaction, updatedCustomer };
}

/**
 * Withdraw money from an account.
 * Returns { success, error, transaction }
 */
export function withdraw(customer, amount) {
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return { success: false, error: 'Withdrawal amount must be a positive number.' };
  }
  if (parsedAmount > customer.balance) {
    return { success: false, error: 'Insufficient funds. Your balance is ETB ' + customer.balance.toFixed(2) };
  }

  const newBalance = customer.balance - parsedAmount;
  const updatedCustomer = { ...customer, balance: newBalance };
  updateCustomer(updatedCustomer);

  const transaction = {
    id: generateTransactionId(),
    senderAccount: customer.accountNumber,
    receiverAccount: null,
    type: 'withdrawal',
    amount: parsedAmount,
    description: 'Cash withdrawal',
    status: 'completed',
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  addTransaction(transaction);

  return { success: true, transaction, updatedCustomer };
}

/**
 * Transfer money between two accounts.
 * Returns { success, error }
 */
export function transfer(senderCustomer, recipientAccountNumber, amount, description = '') {
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return { success: false, error: 'Transfer amount must be a positive number.' };
  }
  if (senderCustomer.accountNumber === recipientAccountNumber) {
    return { success: false, error: 'You cannot transfer money to your own account.' };
  }

  const recipient = getCustomerByAccountNumber(recipientAccountNumber);
  if (!recipient) {
    return { success: false, error: 'Recipient account not found.' };
  }
  if (recipient.status === 'inactive') {
    return { success: false, error: 'The recipient account is deactivated.' };
  }
  if (parsedAmount > senderCustomer.balance) {
    return { success: false, error: 'Insufficient funds. Your balance is ETB ' + senderCustomer.balance.toFixed(2) };
  }

  // Update sender
  const senderNewBalance = senderCustomer.balance - parsedAmount;
  updateCustomer({ ...senderCustomer, balance: senderNewBalance });

  // Update recipient
  const recipientNewBalance = recipient.balance + parsedAmount;
  updateCustomer({ ...recipient, balance: recipientNewBalance });

  const desc = description.trim() || 'Money transfer';
  const now = new Date().toISOString();

  // Sender transaction
  const senderTxn = {
    id: generateTransactionId(),
    senderAccount: senderCustomer.accountNumber,
    receiverAccount: recipientAccountNumber,
    type: 'transfer',
    amount: parsedAmount,
    description: desc,
    status: 'completed',
    balanceAfter: senderNewBalance,
    createdAt: now,
  };
  addTransaction(senderTxn);

  // Recipient transaction
  const recipientTxn = {
    id: generateTransactionId(),
    senderAccount: senderCustomer.accountNumber,
    receiverAccount: recipientAccountNumber,
    type: 'transfer',
    amount: parsedAmount,
    description: desc + ' (received)',
    status: 'completed',
    balanceAfter: recipientNewBalance,
    createdAt: now,
  };
  addTransaction(recipientTxn);

  return {
    success: true,
    senderTxn,
    recipientTxn,
    updatedSender: { ...senderCustomer, balance: senderNewBalance },
  };
}
