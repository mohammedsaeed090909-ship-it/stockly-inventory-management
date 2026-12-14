
import '../../styles/components/Topbar.css';

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>Dashboard</h1>
        <p>Manage your inventory and track your business.</p>
      </div>

      <div className="topbar-actions">
        <button className="notification-button" aria-label="Notifications">
          <span>♧</span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">MS</div>
          <div className="profile-info">
            <span className="profile-name">Mohamed Saeed</span>
            <span className="profile-role">Workspace Owner</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
