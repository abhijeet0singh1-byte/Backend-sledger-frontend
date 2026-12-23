
import TransactionList from "../components/dashboard/TransactionList";
import { useTransactions } from "../context/TransactionsContext";

function TransactionsPage() {
    const {
        transactions,
        addTransaction,
        deleteTransaction,
        editTransaction
    } = useTransactions();

    return (
        <TransactionList
            transactions={transactions}
            onAdd={addTransaction}
            onDelete={deleteTransaction}
            onEdit={editTransaction}
        />
    );
}

export default TransactionsPage;
