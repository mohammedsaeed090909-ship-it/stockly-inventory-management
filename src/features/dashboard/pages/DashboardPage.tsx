import StatCard from "../components/StatCard";
import SalesChart from '../components/SalesChart';
import '../../../styles/components/DashboardPage.css';

function DashboardPage(){
    return (
        <div className="stats-grid">
        <StatCard
            title="Total Sales"
            value="$24,500"
            description="Total revenue generated"
            trend={12.5}
            trendDirection="up"
            trendLabel="vs last month"
            trendStatus="positive"
            ><SalesChart/>
            </StatCard>
            
        <StatCard
            title="Inventory Value"
            value="$24,500"
            description="Current stock value"
            trend={5.2}
            trendDirection="down"
            trendLabel="vs last month"
            trendStatus="negative"
            />
        <StatCard
            title="Total Orders"
            value="356"
            description="All recorded orders"
            trend={8.1}
            trendDirection="up"
            trendLabel="vs last month"
            trendStatus="positive"
            />
        <StatCard
            title="Low Stock"
            value="12"
            description="Products need attention"
            trend={3.4}
            trendDirection="down"
            trendLabel="vs last month"
            trendStatus="negative"
        />
        </div>
    )
}

export default DashboardPage;