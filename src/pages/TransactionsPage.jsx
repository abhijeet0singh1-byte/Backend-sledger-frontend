
import TransactionList from "../components/dashboard/TransactionList";

function TransactionsPage({
    transactions,
    onAdd,
    onDelete,
    onEdit
}) {
    return (
        <TransactionList
            transactions={transactions}
            onAdd={onAdd}
            onDelete={onDelete}
            onEdit={onEdit}
        />
    );
}

export default TransactionsPage;
