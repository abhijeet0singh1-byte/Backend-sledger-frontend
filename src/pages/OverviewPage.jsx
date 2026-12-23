
import Card from "../components/common/Card";
import { useTransactions } from "../context/TransactionsContext";

function OverviewPage() {
    const { transactions, totals } = useTransactions();

    const balanceData = {
        title: "Account Balance",
        amount: totals.balance,
        currency: "₹",
        description: "Your available balance"
    };

    const incomeData = {
        title: "Total Income",
        amount: totals.income,
        currency: "₹",
        description: "Total credited transactions"
    };

    const expensesData = {
        title: "Total Expenses",
        amount: totals.expenses,
        currency: "₹",
        description: "Total debited transactions"
    };

    return (
        <>
            <section className="welcome-section">
                <div>
                    <h2>Welcome back! 👋</h2>
                    <p>Here's what's happening with your money today.</p>
                </div>

                <div className="date-badge">
                    ✦ Financial Overview
                </div>
            </section>

            <section className="dashboard-cards">
                <Card account={balanceData} />
                <Card account={incomeData} />
                <Card account={expensesData} />
            </section>

            <section className="overview-summary">
                <h2>Account Activity</h2>

                <p>
                    You currently have {transactions.length} transactions recorded.
                </p>

                <p>
                    Visit Transactions to manage your records.
                </p>
            </section>
        </>
    );
}

export default OverviewPage;
