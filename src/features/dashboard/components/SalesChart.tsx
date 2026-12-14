
import '../../../styles/components/SalesChart.css';

import {
    Area,
    Tooltip,
    XAxis,
    AreaChart,
    ResponsiveContainer,
    CartesianGrid,
} from 'recharts';

const salesData = [
    { day: 'Mon', sales: 1200 },
    { day: 'Tue', sales: 1900 },
    { day: 'Wed', sales: 1500 },
    { day: 'Thu', sales: 1800 },
    { day: 'Fri', sales: 2200 },
    { day: 'Sat', sales: 2500 },
    { day: 'Sun', sales: 2100 },
];

function SalesChart() {
    return (
    <div className="sales-chart">
        <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={salesData}>
            <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
            <stop className="sales-chart-gradient-start" offset="5%" />
            <stop className="sales-chart-gradient-end" offset="95%" />
            </linearGradient>
            </defs>
            <CartesianGrid className="sales-chart-grid" />
            <XAxis dataKey="day" />
            <Tooltip />
            <Area
            className="sales-chart-area"
            type="monotone"
            dataKey="sales"
            />
        </AreaChart>
        </ResponsiveContainer>
    </div>
    );
}

export default SalesChart;
