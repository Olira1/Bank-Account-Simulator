import { generateTransactionId, generateId } from '../utils/idGenerator';
import {
  getCustomers,
  saveCustomers,
  saveAdmin,
  saveTransactions,
  getAdmin,
  clearAllData,
} from './storageService';

const DEMO_CUSTOMERS = [
  {
    id: generateId(),
    accountNumber: '1000000001',
    fullName: 'Abebe Girma',
    email: 'abebe@example.com',
    phone: '0911111111',
    password: 'password123',
    balance: 15000,
    status: 'active',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: generateId(),
    accountNumber: '1000000002',
    fullName: 'Sara Tadesse',
    email: 'sara@example.com',
    phone: '0922222222',
    password: 'password123',
    balance: 32000,
    status: 'active',
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: generateId(),
    accountNumber: '1000000003',
    fullName: 'Dawit Bekele',
    email: 'dawit@example.com',
    phone: '0933333333',
    password: 'password123',
    balance: 8500,
    status: 'active',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

function buildDemoTransactions(customers) {
  const [abebe, sara, dawit] = customers;
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  return [
    {
      id: generateTransactionId(),
      senderAccount: abebe.accountNumber,
      receiverAccount: null,
      type: 'deposit',
      amount: 20000,
      description: 'Initial deposit',
      status: 'completed',
      balanceAfter: 20000,
      createdAt: new Date(now - 28 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: sara.accountNumber,
      receiverAccount: null,
      type: 'deposit',
      amount: 50000,
      description: 'Initial deposit',
      status: 'completed',
      balanceAfter: 50000,
      createdAt: new Date(now - 18 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: abebe.accountNumber,
      receiverAccount: null,
      type: 'withdrawal',
      amount: 5000,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 15000,
      createdAt: new Date(now - 15 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: sara.accountNumber,
      receiverAccount: abebe.accountNumber,
      type: 'transfer',
      amount: 3000,
      description: 'Sent to Abebe',
      status: 'completed',
      balanceAfter: 47000,
      createdAt: new Date(now - 10 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: sara.accountNumber,
      receiverAccount: abebe.accountNumber,
      type: 'transfer',
      amount: 3000,
      description: 'Sent to Abebe (received)',
      status: 'completed',
      balanceAfter: 18000,
      createdAt: new Date(now - 10 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: dawit.accountNumber,
      receiverAccount: null,
      type: 'deposit',
      amount: 10000,
      description: 'Salary deposit',
      status: 'completed',
      balanceAfter: 10000,
      createdAt: new Date(now - 8 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: dawit.accountNumber,
      receiverAccount: null,
      type: 'withdrawal',
      amount: 1500,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 8500,
      createdAt: new Date(now - 5 * day).toISOString(),
    },
    {
      id: generateTransactionId(),
      senderAccount: sara.accountNumber,
      receiverAccount: null,
      type: 'withdrawal',
      amount: 15000,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 32000,
      createdAt: new Date(now - 3 * day).toISOString(),
    },
  ];
}

/**
 * Seeds demo data only if no customers exist yet.
 */
export function seedDemoData() {
  const existing = getCustomers();
  if (existing.length > 0) return; // already seeded

  saveCustomers(DEMO_CUSTOMERS);
  saveTransactions(buildDemoTransactions(DEMO_CUSTOMERS));

  if (!getAdmin()) {
    saveAdmin({
      email: 'admin@banksimulator.com',
      password: 'admin123',
      role: 'admin',
    });
  }
}

/**
 * Wipes all data and re-seeds.
 */
export function resetDemoData() {
  clearAllData();
  saveCustomers(DEMO_CUSTOMERS);
  saveTransactions(buildDemoTransactions(DEMO_CUSTOMERS));
  saveAdmin({
    email: 'admin@banksimulator.com',
    password: 'admin123',
    role: 'admin',
  });
}
