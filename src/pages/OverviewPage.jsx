
import Card from "../components/common/Card";

function OverviewPage({
    balanceData,
    incomeData,
    expensesData,
    transactions
}) {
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
