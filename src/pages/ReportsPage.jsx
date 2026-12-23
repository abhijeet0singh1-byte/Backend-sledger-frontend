
import { useTransactions } from "../context/TransactionsContext";

function ReportsPage() {
    const { transactions } = useTransactions();

    return (
        <section className="page-panel">

            <h2>Reports</h2>

            <p className="page-description">
                Your transaction records at a glance.
            </p>

            <div className="analytics-card">
                <span>Total recorded transactions</span>
                <h3>{transactions.length}</h3>
            </div>

            <p className="page-description">
                Detailed downloadable reports will be added later.
            </p>

        </section>
    );
}

export default ReportsPage;
