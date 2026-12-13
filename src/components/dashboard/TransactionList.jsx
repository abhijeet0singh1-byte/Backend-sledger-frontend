
import { useState } from "react";
import { createPortal } from "react-dom";
import TransactionItem from "./TransactionItem";
import EditTransactionModal from "./EditTransactionModal";

function TransactionList({ transactions, onAdd, onDelete, onEdit }) {
    // FORM STATE
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("Debit");
    const [category, setCategory] = useState("Other");

    const [date, setDate] = useState(
        () => new Date().toISOString().split("T")[0]
    );

    // SEARCH, FILTER AND SORT STATE
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    // SHOW MORE STATE
    const [visibleCount, setVisibleCount] = useState(5);

    // EDIT STATE
    const [editingTransaction, setEditingTransaction] = useState(null);

    const [editForm, setEditForm] = useState({
        title: "",
        amount: "",
        type: "Debit",
        category: "Other",
        date: ""
    });

    const [editError, setEditError] = useState("");

    // ADD TRANSACTION
    function handleSubmit(event) {
        event.preventDefault();

        const numericAmount = Number(amount);

        if (
            !title.trim() ||
            amount.trim() === "" ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0 ||
            !date
        ) {
            alert("Please enter valid transaction details");
            return;
        }

        const newTransaction = {
            id: Date.now(),
            createdAt: Date.now(),
            title: title.trim(),
            amount: numericAmount,
            type,
            category,
            date
        };

        onAdd(newTransaction);

        // RESET FORM
        setTitle("");
        setAmount("");
        setType("Debit");
        setCategory("Other");
        setDate(new Date().toISOString().split("T")[0]);
    }

    // OPEN EDIT MODAL
    function handleRequestEdit(transaction) {
        setEditingTransaction(transaction);

        setEditForm({
            title: transaction.title ?? "",
            amount: String(transaction.amount ?? ""),
            type: transaction.type ?? "Debit",
            category: transaction.category ?? "Other",
            date: transaction.date ?? ""
        });

        setEditError("");
    }

    // UPDATE ONE FIELD IN THE EDIT FORM
    function handleEditFieldChange(field, value) {
        setEditForm(previousForm => ({
            ...previousForm,
            [field]: value
        }));
    }

    // VALIDATE AND SAVE EDITED TRANSACTION
    function handleSaveEdit() {
        const numericAmount = Number(editForm.amount);

        if (!editForm.title.trim()) {
            setEditError("Please enter a transaction title.");
            return;
        }

        if (
            editForm.amount.trim() === "" ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
        ) {
            setEditError("Enter a valid positive amount.");
            return;
        }

        if (!editForm.date) {
            setEditError("Please select a date.");
            return;
        }

        const updatedFields = {
            title: editForm.title.trim(),
            amount: numericAmount,
            type: editForm.type,
            category: editForm.category,
            date: editForm.date
        };

        onEdit(editingTransaction.id, updatedFields);

        handleCancelEdit();
    }

    // CANCEL EDIT
    function handleCancelEdit() {
        setEditingTransaction(null);

        setEditForm({
            title: "",
            amount: "",
            type: "Debit",
            category: "Other",
            date: ""
        });

        setEditError("");
    }

    // SEARCH AND FILTER
    const filteredTransactions = transactions.filter(transaction => {
        const matchesSearch = transaction.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesType =
            filterType === "All" ||
            transaction.type === filterType;

        return matchesSearch && matchesType;
    });

    // SORT TRANSACTIONS
    const visibleTransactions = [...filteredTransactions].sort((a, b) => {
        if (sortOrder === "newest") {
            return (b.createdAt ?? b.id) - (a.createdAt ?? a.id);
        }

        if (sortOrder === "oldest") {
            return (a.createdAt ?? a.id) - (b.createdAt ?? b.id);
        }

        if (sortOrder === "high") {
            return b.amount - a.amount;
        }

        if (sortOrder === "low") {
            return a.amount - b.amount;
        }

        return 0;
    });

    // LIMIT DISPLAYED TRANSACTIONS
    const displayedTransactions = visibleTransactions.slice(
        0,
        visibleCount
    );

    return (
        <div className="transaction-section">
            <h2>Transactions</h2>

            {/* SEARCH */}
            <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={event => {
                    setSearch(event.target.value);
                    setVisibleCount(5);
                }}
            />

            {/* TYPE FILTER */}
            <select
                value={filterType}
                onChange={event => {
                    setFilterType(event.target.value);
                    setVisibleCount(5);
                }}
            >
                <option value="All">All Transactions</option>
                <option value="Credit">Credit</option>
                <option value="Debit">Debit</option>
            </select>

            {/* SORT */}
            <select
                value={sortOrder}
                onChange={event => setSortOrder(event.target.value)}
            >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="high">Amount: High to Low</option>
                <option value="low">Amount: Low to High</option>
            </select>

            <p>
                Showing {displayedTransactions.length} of{" "}
                {visibleTransactions.length} transactions
            </p>

            {/* TRANSACTION LIST */}
            {displayedTransactions.length === 0 ? (
                <p>No matching transactions found.</p>
            ) : (
                displayedTransactions.map(transaction => (
                    <TransactionItem
                        key={transaction.id}
                        transaction={transaction}
                        onDelete={onDelete}
                        onRequestEdit={handleRequestEdit}
                    />
                ))
            )}

            {/* SHOW MORE */}
            {visibleCount < visibleTransactions.length && (
                <button
                    type="button"
                    onClick={() =>
                        setVisibleCount(previous => previous + 5)
                    }
                >
                    Show More
                </button>
            )}

            {/* SHOW LESS */}
            {visibleCount > 5 && (
                <button
                    type="button"
                    onClick={() => setVisibleCount(5)}
                >
                    Show Less
                </button>
            )}

            {/* ADD TRANSACTION FORM */}
            <form onSubmit={handleSubmit}>
                <h2>Add Transaction</h2>

                <input
                    type="text"
                    placeholder="Transaction title"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Amount"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={event => setAmount(event.target.value)}
                    required
                />

                <select
                    value={type}
                    onChange={event => setType(event.target.value)}
                >
                    <option value="Debit">Debit</option>
                    <option value="Credit">Credit</option>
                </select>

                <select
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                >
                    <option value="Other">Other</option>
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Travel">Travel</option>
                    <option value="Education">Education</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills">Bills</option>
                    <option value="Salary">Salary</option>
                </select>

                <input
                    type="date"
                    value={date}
                    onChange={event => setDate(event.target.value)}
                    required
                />

                <button type="submit">
                    Add Transaction
                </button>
            </form>

            {/* EDIT MODAL */}
            {editingTransaction &&
                createPortal(
                    <EditTransactionModal
                        transaction={editingTransaction}
                        formData={editForm}
                        error={editError}
                        onFieldChange={handleEditFieldChange}
                        onSave={handleSaveEdit}
                        onCancel={handleCancelEdit}
                    />,
                    document.body
                )}
        </div>
    );
}

export default TransactionList;
