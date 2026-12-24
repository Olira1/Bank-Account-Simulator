import {
  getCustomers,
  saveCustomers,
  saveAdmin,
  saveTransactions,
  getAdmin,
  clearAllData,
} from './storageService';

// Fixed IDs — defined as constants so they never change between resets
const CUSTOMER_IDS = {
  abebe: 'demo-customer-abebe-001',
  sara:  'demo-customer-sara-002',
  dawit: 'demo-customer-dawit-003',
};

function makeDemoCustomers() {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  return [
    {
      id: CUSTOMER_IDS.abebe,
      accountNumber: '1000000001',
      fullName: 'Abebe Girma',
      email: 'abebe@example.com',
      phone: '0911111111',
      password: 'password123',
      balance: 15000,
      status: 'active',
      createdAt: new Date(now - 30 * day).toISOString(),
    },
    {
      id: CUSTOMER_IDS.sara,
      accountNumber: '1000000002',
      fullName: 'Sara Tadesse',
      email: 'sara@example.com',
      phone: '0922222222',
      password: 'password123',
      balance: 32000,
      status: 'active',
      createdAt: new Date(now - 20 * day).toISOString(),
    },
    {
      id: CUSTOMER_IDS.dawit,
      accountNumber: '1000000003',
      fullName: 'Dawit Bekele',
      email: 'dawit@example.com',
      phone: '0933333333',
      password: 'password123',
      balance: 8500,
      status: 'active',
      createdAt: new Date(now - 10 * day).toISOString(),
    },
  ];
}

function makeDemoTransactions() {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  return [
    // Abebe deposits 20000
    {
      id: 'TXN-DEMO-001',
      senderAccount: '1000000001',
      receiverAccount: null,
      type: 'deposit',
      amount: 20000,
      description: 'Initial deposit',
      status: 'completed',
      balanceAfter: 20000,
      createdAt: new Date(now - 28 * day).toISOString(),
    },
    // Sara deposits 50000
    {
      id: 'TXN-DEMO-002',
      senderAccount: '1000000002',
      receiverAccount: null,
      type: 'deposit',
      amount: 50000,
      description: 'Initial deposit',
      status: 'completed',
      balanceAfter: 50000,
      createdAt: new Date(now - 18 * day).toISOString(),
    },
    // Abebe withdraws 5000
    {
      id: 'TXN-DEMO-003',
      senderAccount: '1000000001',
      receiverAccount: null,
      type: 'withdrawal',
      amount: 5000,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 15000,
      createdAt: new Date(now - 15 * day).toISOString(),
    },
    // Sara transfers 3000 to Abebe — sender record
    {
      id: 'TXN-DEMO-004',
      senderAccount: '1000000002',
      receiverAccount: '1000000001',
      type: 'transfer',
      amount: 3000,
      description: 'Sent to Abebe',
      status: 'completed',
      balanceAfter: 47000,
      createdAt: new Date(now - 10 * day).toISOString(),
    },
    // Sara transfers 3000 to Abebe — recipient record (shows in Abebe's history)
    {
      id: 'TXN-DEMO-005',
      senderAccount: '1000000002',
      receiverAccount: '1000000001',
      type: 'transfer',
      amount: 3000,
      description: 'Received from Sara Tadesse',
      status: 'completed',
      balanceAfter: 18000,
      createdAt: new Date(now - 10 * day).toISOString(),
    },
    // Dawit deposits 10000
    {
      id: 'TXN-DEMO-006',
      senderAccount: '1000000003',
      receiverAccount: null,
      type: 'deposit',
      amount: 10000,
      description: 'Salary deposit',
      status: 'completed',
      balanceAfter: 10000,
      createdAt: new Date(now - 8 * day).toISOString(),
    },
    // Dawit withdraws 1500
    {
      id: 'TXN-DEMO-007',
      senderAccount: '1000000003',
      receiverAccount: null,
      type: 'withdrawal',
      amount: 1500,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 8500,
      createdAt: new Date(now - 5 * day).toISOString(),
    },
    // Sara withdraws 15000
    {
      id: 'TXN-DEMO-008',
      senderAccount: '1000000002',
      receiverAccount: null,
      type: 'withdrawal',
      amount: 15000,
      description: 'Cash withdrawal',
      status: 'completed',
      balanceAfter: 32000,
      createdAt: new Date(now - 3 * day).toISOString(),
    },
    // Abebe deposits 1000 (bonus recent activity)
    {
      id: 'TXN-DEMO-009',
      senderAccount: '1000000001',
      receiverAccount: null,
      type: 'deposit',
      amount: 1000,
      description: 'Cash deposit',
      status: 'completed',
      balanceAfter: 16000,
      createdAt: new Date(now - 1 * day).toISOString(),
    },
    // Abebe transfers 1000 to Dawit — sender record
    {
      id: 'TXN-DEMO-010',
      senderAccount: '1000000001',
      receiverAccount: '1000000003',
      type: 'transfer',
      amount: 1000,
      description: 'Sent to Dawit',
      status: 'completed',
      balanceAfter: 15000,
      createdAt: new Date(now - 1 * day + 60000).toISOString(),
    },
    // Abebe transfers 1000 to Dawit — recipient record
    {
      id: 'TXN-DEMO-011',
      senderAccount: '1000000001',
      receiverAccount: '1000000003',
      type: 'transfer',
      amount: 1000,
      description: 'Received from Abebe Girma',
      status: 'completed',
      balanceAfter: 9500,
      createdAt: new Date(now - 1 * day + 60000).toISOString(),
    },
  ];
}

/**
 * Seeds demo data only if no customers exist yet.
 */
export function seedDemoData() {
  const existing = getCustomers();
  if (existing.length > 0) return;

  saveCustomers(makeDemoCustomers());
  saveTransactions(makeDemoTransactions());

  if (!getAdmin()) {
    saveAdmin({
      email: 'admin@banksimulator.com',
      password: 'admin123',
      role: 'admin',
    });
  }
}

/**
 * Wipes all data and re-seeds fresh demo data.
 */
export function resetDemoData() {
  clearAllData();
  saveCustomers(makeDemoCustomers());
  saveTransactions(makeDemoTransactions());
  saveAdmin({
    email: 'admin@banksimulator.com',
    password: 'admin123',
    role: 'admin',
  });
}
