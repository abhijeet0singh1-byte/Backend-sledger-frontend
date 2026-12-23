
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

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<MainLayout />}>

                    <Route index element={<OverviewPage />} />

                    <Route path="transactions" element={<TransactionsPage />} />

                    <Route path="analytics" element={<AnalyticsPage />} />

                    <Route path="reports" element={<ReportsPage />} />

                    <Route path="settings" element={<SettingsPage />} />

                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
