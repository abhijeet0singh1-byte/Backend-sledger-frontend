
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { TransactionsProvider } from "./context/TransactionsContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <TransactionsProvider>
            <App />
        </TransactionsProvider>
    </StrictMode>
);
