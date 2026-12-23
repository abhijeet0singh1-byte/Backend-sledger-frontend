
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { Outlet } from "react-router-dom";
import { useTransactions } from "../context/TransactionsContext";

function MainLayout() {
    const { status } = useTransactions();

    return (
        <div className="app-shell">

            <Sidebar />

            <main className="main-content">

                <Header />

                {status === "error" && (
                    <div className="storage-warning" role="alert">

                        <div className="storage-warning-icon">!</div>

                        <div>
                            <strong>
                                Saved transactions could not be loaded
                            </strong>

                            <p>
                                Your saved transactions could not be read, so
                                temporary sample transactions are being
                                displayed for now. Your original stored content
                                has been preserved and left untouched.
                            </p>
                        </div>

                    </div>
                )}

                <Outlet />

                <footer className="app-footer">
                    Sledger · Manage your money smarter.
                </footer>

            </main>

        </div>
    );
}

export default MainLayout;
