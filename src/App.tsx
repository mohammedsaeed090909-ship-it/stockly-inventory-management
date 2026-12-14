import './App.css';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardPage from './features/dashboard/pages/DashboardPage';

function App() {
  return (
  <DashboardLayout>
    <DashboardPage />
  </DashboardLayout>
  )
}

export default App;
