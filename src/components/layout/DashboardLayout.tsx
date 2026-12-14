import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import '../../styles/components/Sidebar.css';
import '../../styles/components/DashboardLayout.css';
import Topbar from './Topbar';


interface DashboardLayoutProps {
  children: ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        <Topbar/>
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
