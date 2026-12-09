
function Header() {
    return (
        <header className="topbar">

            <div>
                <p className="topbar-subtitle">
                    YOUR FINANCIAL SPACE
                </p>

                <h1>Sledger Dashboard</h1>
            </div>

            <div className="topbar-profile">

                <div className="notification-icon">
                    ♧
                </div>

                <div className="profile-avatar">
                    AS
                </div>

                <div className="profile-details">
                    <strong>Abhijeet</strong>
                    <small>Personal Account</small>
                </div>

            </div>

        </header>
    );
}

export default Header;
