import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import {
    loadTransactions,
    saveTransactions
} from "../data/transactionService";
import { mockAccounts } from "../data/mockData";

const TransactionsContext = createContext(null);

export function TransactionsProvider({ children }) {
    const [transactions, setTransactions] = useState([]);
    const [status, setStatus] = useState("loading");
    const [accounts] = useState(mockAccounts);

    useEffect(() => {
        let cancelled = false;

        loadTransactions().then((result) => {
            if (cancelled) {
                return;
            }

            setTransactions(result.transactions);
            setStatus(result.status);
        });

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (status !== "success" && status !== "empty") {
            return;
        }

        saveTransactions(transactions);
    }, [transactions, status]);

    const totals = useMemo(() => {
        const totalOpeningBalance = accounts.reduce(
            (total, account) => total + Number(account.openingBalance || 0),
            0
        );

        const income = transactions.reduce((total, transaction) => {
            return transaction.type === "Credit"
                ? total + Number(transaction.amount || 0)
                : total;
        }, 0);

        const expenses = transactions.reduce((total, transaction) => {
            return transaction.type === "Debit"
                ? total + Number(transaction.amount || 0)
                : total;
        }, 0);

        return {
            income,
            expenses,
            balance: totalOpeningBalance + income - expenses
        };
    }, [accounts, transactions]);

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

    return (
        <TransactionsContext.Provider
            value={{
                accounts,
                transactions,
                status,
                totals,
                addTransaction,
                deleteTransaction,
                editTransaction
            }}
        >
            {children}
        </TransactionsContext.Provider>
    );
}

export function useTransactions() {
    const context = useContext(TransactionsContext);

    if (context === null) {
        throw new Error(
            "useTransactions must be used inside TransactionsProvider"
        );
    }

    return context;
}