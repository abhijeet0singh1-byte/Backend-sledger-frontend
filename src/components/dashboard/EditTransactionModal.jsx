
function EditTransactionModal({
    transaction,
    amount,
    error,
    onAmountChange,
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
                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={event =>
                            onAmountChange(event.target.value)
                        }
                    />

                    {error && (
                        <p className="modal-error">{error}</p>
                    )}

                    <div className="modal-actions">
                        <button type="submit">
                            Save
                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditTransactionModal;
