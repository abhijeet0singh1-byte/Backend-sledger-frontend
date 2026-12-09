
function TransactionItem({ transaction, onDelete, onEdit }) {

    function handleEdit() {
        const newAmount = prompt("Enter the new amount:");

        if (newAmount === null || newAmount.trim() === "") {
            return;
        }

        const amount = Number(newAmount);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Please enter a valid positive amount.");
            return;
        }

        onEdit(transaction.id, amount);
    }

    // Format transaction date
    const formattedDate = transaction.date
        ? new Date(
            `${transaction.date}T00:00:00`
          ).toLocaleDateString("en-IN", {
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

                <p>
                    Category: {transaction.category || "Uncategorized"}
                </p>

                <p>
                    Date: {formattedDate}
                </p>
            </div>

            <div>
                <button onClick={handleEdit}>
                    Edit
                </button>

                <button onClick={() => onDelete(transaction.id)}>
                    Delete
                </button>
            </div>

        </div>
    );
}

export default TransactionItem;
