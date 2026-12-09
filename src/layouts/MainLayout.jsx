
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <div className="app-shell">

            <Sidebar />

            <main className="main-content">

                <Header />

                <Outlet />

                <footer className="app-footer">
                    Sledger · Manage your money smarter.
                </footer>

            </main>

        </div>
    );
}

export default MainLayout;
