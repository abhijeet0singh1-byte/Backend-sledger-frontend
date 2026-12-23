export const mockAccounts = [
  {
    id: 'acc_1',
    name: 'Cash Wallet',
    type: 'cash',
    openingBalance: 1500,
    status: 'active',
  },
  {
    id: 'acc_2',
    name: 'HDFC Savings',
    type: 'savings',
    openingBalance: 25000,
    status: 'active',
  },
  {
    id: 'acc_3',
    name: 'Current Account',
    type: 'current',
    openingBalance: 10000,
    status: 'active',
  },
];

export const mockTransactions = [
  {
    id: 'txn_1',
    accountId: 'acc_2',
    type: 'income',
    category: 'Salary',
    amount: 45000,
    date: '2026-12-01',
    note: 'December salary',
  },
  {
    id: 'txn_2',
    accountId: 'acc_1',
    type: 'expense',
    category: 'Food',
    amount: 450,
    date: '2026-12-05',
    note: 'Lunch with friends',
  },
  {
    id: 'txn_3',
    accountId: 'acc_2',
    type: 'expense',
    category: 'Rent',
    amount: 12000,
    date: '2026-12-07',
    note: 'Monthly rent',
  },
];