
function EditTransactionModal({
    transaction,
    formData,
    error,
    onFieldChange,
    onSave,
    onCancel
}) {
    function handleSubmit(event) {
        event.preventDefault();
        onSave();
    }

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-label="Edit transaction"
                onClick={event => event.stopPropagation()}
            >
                <h2>Edit Transaction</h2>

                <p className="modal-subtitle">
                    {transaction.title}
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="edit-title">Title</label>
                    <input
                        id="edit-title"
                        type="text"
                        value={formData.title}
                        onChange={event =>
                            onFieldChange("title", event.target.value)
                        }
                        required
                    />

                    <label htmlFor="edit-amount">Amount</label>
                    <input
                        id="edit-amount"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={formData.amount}
                        onChange={event =>
                            onFieldChange("amount", event.target.value)
                        }
                        required
                    />

                    <label htmlFor="edit-type">Transaction Type</label>
                    <select
                        id="edit-type"
                        value={formData.type}
                        onChange={event =>
                            onFieldChange("type", event.target.value)
                        }
                    >
                        <option value="Debit">Debit</option>
                        <option value="Credit">Credit</option>
                    </select>

                    <label htmlFor="edit-category">Category</label>
                    <select
                        id="edit-category"
                        value={formData.category}
                        onChange={event =>
                            onFieldChange("category", event.target.value)
                        }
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

                    <label htmlFor="edit-date">Date</label>
                    <input
                        id="edit-date"
                        type="date"
                        value={formData.date}
                        onChange={event =>
                            onFieldChange("date", event.target.value)
                        }
                        required
                    />

                    {error && (
                        <p className="modal-error">{error}</p>
                    )}

                    <div className="modal-actions">
                        <button type="submit">
                            Save Changes
                        </button>

                        <button type="button" onClick={onCancel}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditTransactionModal;
