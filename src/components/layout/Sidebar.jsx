
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="brand">
                <div className="brand-logo">S</div>
                <span>Sledger</span>
            </div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="sidebar-nav">

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <span>◈</span> Overview
                </NavLink>

                <NavLink
                    to="/transactions"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <span>↔</span> Transactions
                </NavLink>

                <NavLink
                    to="/analytics"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <span>▥</span> Analytics
                </NavLink>

                <NavLink
                    to="/reports"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <span>◷</span> Reports
                </NavLink>

            </nav>

            <p className="sidebar-label settings-label">
                PREFERENCES
            </p>

            <nav className="sidebar-nav">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }
                >
                    <span>⚙</span> Settings
                </NavLink>
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-avatar">AS</div>

                <div>
                    <strong>My Account</strong>
                    <small>Personal Workspace</small>
                </div>
            </div>

        </aside>
    );
}

export default Sidebar;
