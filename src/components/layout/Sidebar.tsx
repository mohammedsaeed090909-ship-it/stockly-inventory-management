
import '../../styles/components/Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
        <header className="sidebar-header">
            <div className="sidebar-logo">
            <span>S</span>
            </div>
            <h2>Stockly</h2>
        </header>

        <div className="sidebar-section">
            <span className="sidebar-section-title">WORKSPACE</span>

            <nav className="sidebar-nav">
            <a href="#" className="sidebar-link active">
                <span className="sidebar-link-icon">▦</span>
                <span>Overview</span>
            </a>
            </nav>
        </div>

        <div className="sidebar-footer">
            <span className="sidebar-status"></span>
            <span>Inventory Management</span>
        </div>
        </aside>
    );
}

export default Sidebar;
