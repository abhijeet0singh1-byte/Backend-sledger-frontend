const STORAGE_KEY = "transactions";

const DEFAULT_TRANSACTIONS = [
    {
        id: 101,
        title: "Amazon Purchase",
        amount: 2000,
        type: "Debit",
        category: "Shopping",
        date: "2026-12-05",
        createdAt: 1764931200000
    },
    {
        id: 102,
        title: "Salary",
        amount: 30000,
        type: "Credit",
        category: "Salary",
        date: "2026-12-01",
        createdAt: 1764590400000
    },
    {
        id: 103,
        title: "Electricity Bill",
        amount: 1500,
        type: "Debit",
        category: "Bills",
        date: "2026-12-04",
        createdAt: 1764844800000
    },
    {
        id: 104,
        title: "Grocery",
        amount: 3000,
        type: "Debit",
        category: "Food",
        date: "2026-12-03",
        createdAt: 1764758400000
    }
];

function isOptionalString(value) {
    return (
        value === undefined ||
        value === null ||
        typeof value === "string"
    );
}

function isValidTransaction(transaction) {
    return (
        transaction !== null &&
        typeof transaction === "object" &&
        typeof transaction.id !== "undefined" &&
        typeof transaction.title === "string" &&
        typeof transaction.amount === "number" &&
        Number.isFinite(transaction.amount) &&
        (transaction.type === "Credit" || transaction.type === "Debit") &&
        isOptionalString(transaction.category) &&
        isOptionalString(transaction.date)
    );
}

function readTransactions() {
    try {
        const savedTransactions = localStorage.getItem(STORAGE_KEY);

        if (savedTransactions === null) {
            return {
                transactions: DEFAULT_TRANSACTIONS,
                status: "empty"
            };
        }

        const parsedTransactions = JSON.parse(savedTransactions);

        if (
            !Array.isArray(parsedTransactions) ||
            !parsedTransactions.every(isValidTransaction)
        ) {
            console.warn(
                "Invalid transaction data in localStorage. Using default transactions."
            );
            return {
                transactions: DEFAULT_TRANSACTIONS,
                status: "error"
            };
        }

        return {
            transactions: parsedTransactions,
            status: "success"
        };
    } catch (error) {
        console.warn(
            "Could not read transactions from localStorage. Using default transactions.",
            error
        );
        return {
            transactions: DEFAULT_TRANSACTIONS,
            status: "error"
        };
    }
}

export async function loadTransactions() {
    return readTransactions();
}

export async function saveTransactions(transactions) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(transactions)
        );
    } catch (error) {
        console.warn(
            "Could not save transactions to localStorage.",
            error
        );
    }
}
