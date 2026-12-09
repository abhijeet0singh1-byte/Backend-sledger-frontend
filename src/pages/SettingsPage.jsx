
function SettingsPage() {
    return (
        <section className="page-panel">

            <h2>Settings</h2>

            <p className="page-description">
                Manage your Sledger account preferences.
            </p>

            <div className="settings-option">
                <div>
                    <strong>Account</strong>
                    <p>Personal Workspace</p>
                </div>
                <span>Personal</span>
            </div>

            <div className="settings-option">
                <div>
                    <strong>Application</strong>
                    <p>Sledger Finance Dashboard</p>
                </div>
                <span>v1.0</span>
            </div>

        </section>
    );
}

export default SettingsPage;
