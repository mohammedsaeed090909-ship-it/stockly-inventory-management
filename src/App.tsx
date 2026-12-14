import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import DashboardLayout from './components/layout/DashboardLayout';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import ProductsPage from './features/products/pages/ProductsPage';

function App() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;