
import { useTransactions } from "../context/TransactionsContext";

function AnalyticsPage() {
    const { totals } = useTransactions();
    const { income, expenses, balance } = totals;

    return (
        <section className="page-panel">

            <h2>Financial Analytics</h2>

            <p className="page-description">
                A quick overview of your financial activity.
            </p>

            <div className="analytics-grid">

                <div className="analytics-card">
                    <span>Total Income</span>
                    <h3>₹{income.toLocaleString("en-IN")}</h3>
                </div>

                <div className="analytics-card">
                    <span>Total Expenses</span>
                    <h3>₹{expenses.toLocaleString("en-IN")}</h3>
                </div>

                <div className="analytics-card">
                    <span>Current Balance</span>
                    <h3>₹{balance.toLocaleString("en-IN")}</h3>
                </div>

            </div>

        </section>
    );
}

export default AnalyticsPage;
