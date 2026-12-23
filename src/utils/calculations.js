export function calculateSummary(accounts = [], transactions = []) {
  const totalOpeningBalance = accounts.reduce(
    (sum, account) => sum + Number(account.openingBalance || 0),
    0
  );

  const totalIncome = transactions
    .filter((txn) => txn.type === "Credit")
    .reduce((sum, txn) => sum + Number(txn.amount || 0), 0);

  const totalExpenses = transactions
    .filter((txn) => txn.type === "Debit")
    .reduce((sum, txn) => sum + Number(txn.amount || 0), 0);

  const totalBalance = totalOpeningBalance + totalIncome - totalExpenses;

  return {
    totalBalance,
    totalIncome,
    totalExpenses,
  };
}