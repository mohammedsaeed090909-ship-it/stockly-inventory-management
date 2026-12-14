import StatCard from "../components/StatCard";
import '../../../styles/components/DashboardPage.css';
import { DollarSign, Package, ShoppingCart, AlertTriangle } from 'lucide-react';

function DashboardPage(){
    return (
        <div className="stats-grid">
        <StatCard
            title="Total Sales"
            value="$24,500"
            description="Total revenue generated"
            icon={<DollarSign />}
            variant="green"
            trend={12.5}
            trendDirection="up"
            trendLabel="vs last month"
            trendStatus="positive"
            />
        <StatCard
            title="Inventory Value"
            value="$24,500"
            description="Current stock value"
            icon={<Package />}
            variant="purple"
            trend={5.2}
            trendDirection="down"
            trendLabel="vs last month"
            trendStatus="negative"
            />
        <StatCard
            title="Total Orders"
            value="356"
            description="All recorded orders"
            icon={<ShoppingCart />}
            variant="blue"
            trend={8.1}
            trendDirection="up"
            trendLabel="vs last month"
            trendStatus="positive"
            />
        <StatCard
            title="Low Stock"
            value="12"
            description="Products need attention"
            icon={<AlertTriangle />}
            variant="orange"
            trend={3.4}
            trendDirection="down"
            trendLabel="vs last month"
            trendStatus="positive"
        />
        </div>
    )
}

export default DashboardPage;