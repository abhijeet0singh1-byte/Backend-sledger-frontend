
// In react a function that returns UI is called function component

/** Rules 
 * Components names should start with a capital letter 
 * A component should return React-renderable content.
 * Components can be reused 
 */

// in return there is JSX = javascrpt Xml ==html in js;




import { useState, useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import OverviewPage from "./pages/OverviewPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";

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

function loadTransactions() {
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

function saveTransactions(transactions) {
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

function App() {
    const openingBalance = 5000;

    // TRANSACTION STATE
    const [initialLoad] = useState(loadTransactions);
    const [transactions, setTransactions] = useState(initialLoad.transactions);
    const [loadStatus] = useState(initialLoad.status);

    // SAVE TRANSACTIONS
    useEffect(() => {
        if (loadStatus === "error") {
            return;
        }

        saveTransactions(transactions);
    }, [transactions, loadStatus]);

    // FINANCIAL CALCULATIONS
    const balance = transactions.reduce((total, transaction) => {
        return transaction.type === "Credit"
            ? total + transaction.amount
            : total - transaction.amount;
    }, openingBalance);

    const income = transactions.reduce((total, transaction) => {
        return transaction.type === "Credit"
            ? total + transaction.amount
            : total;
    }, 0);

    const expenses = transactions.reduce((total, transaction) => {
        return transaction.type === "Debit"
            ? total + transaction.amount
            : total;
    }, 0);

    // TRANSACTION OPERATIONS
    function addTransaction(newTransaction) {
        setTransactions(previous => [
            ...previous,
            newTransaction
        ]);
    }

    function deleteTransaction(id) {
        setTransactions(previous =>
            previous.filter(transaction => transaction.id !== id)
        );
    }

   
function editTransaction(id, updatedFields) {
    setTransactions(previousTransactions =>
        previousTransactions.map(transaction => {
            if (transaction.id === id) {
                return {
                    ...transaction,
                    ...updatedFields
                };
            }

            return transaction;
        })
    );
}


    // DASHBOARD DATA
    const balanceData = {
        title: "Account Balance",
        amount: balance,
        currency: "₹",
        description: "Your available balance"
    };

    const incomeData = {
        title: "Total Income",
        amount: income,
        currency: "₹",
        description: "Total credited transactions"
    };

    const expensesData = {
        title: "Total Expenses",
        amount: expenses,
        currency: "₹",
        description: "Total debited transactions"
    };

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<MainLayout storageStatus={loadStatus} />}
                >

                    <Route
                        index
                        element={
                            <OverviewPage
                                balanceData={balanceData}
                                incomeData={incomeData}
                                expensesData={expensesData}
                                transactions={transactions}
                            />
                        }
                    />

                    <Route
                        path="transactions"
                        element={
                            <TransactionsPage
                                transactions={transactions}
                                onAdd={addTransaction}
                                onDelete={deleteTransaction}
                                onEdit={editTransaction}
                            />
                        }
                    />

                    <Route
                        path="analytics"
                        element={
                            <AnalyticsPage
                                income={income}
                                expenses={expenses}
                                balance={balance}
                            />
                        }
                    />

                    <Route
                        path="reports"
                        element={
                            <ReportsPage
                                transactions={transactions}
                            />
                        }
                    />

                    <Route
                        path="settings"
                        element={<SettingsPage />}
                    />

                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
