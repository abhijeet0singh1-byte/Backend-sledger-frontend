
function TransactionItem({ transaction, onDelete, onRequestEdit }) {
    const formattedDate = transaction.date
        ? new Date(`${transaction.date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })
        : "Date unavailable";

    return (
        <div className="transaction-item">
            <div>
                <h3>{transaction.title}</h3>

                <p>
                    {transaction.type === "Credit" ? "+" : "-"}
                    ₹{transaction.amount.toLocaleString("en-IN")}
                </p>

                <p>{transaction.type}</p>
                <p>Category: {transaction.category || "Uncategorized"}</p>
                <p>Date: {formattedDate}</p>
            </div>

            <div>
                <button
                    type="button"
                    onClick={() => onRequestEdit(transaction)}
                >
                    Edit
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TransactionItem;
