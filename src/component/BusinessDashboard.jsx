import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Styles from '../styles/BusinessDashboard.module.css'
import ThoughtsStyles from '../styles/BusinessThoughts.module.css'
import BusinessThoughts from './BusinessThoughts'
import BusinessNews from './BusinessNews'
import { FaClipboardList } from 'react-icons/fa'
import { getPetrolPumpData, seedPetrolPumpData } from '../services/petrolPumpService'
import { formatCurrencyInr, getSalesForCurrentUser, getTodaySales, toNumber } from '../utils/businessMetrics'

const BusinessDashboard = () => {
    const navigate = useNavigate();
    const [userBusiness, setUserBusiness] = useState('');
    const [dashboardData, setDashboardData] = useState({});
    const [salesData, setSalesData] = useState([]);

    useEffect(() => {
        // Get user data from localStorage
        const userData = localStorage.getItem('userData');
        if (userData) {
            const parsedData = JSON.parse(userData);
            setUserBusiness(parsedData.businessType);
            
            const sales = getSalesForCurrentUser();
            setSalesData(sales);
            const todaySales = getTodaySales(sales);
            
            const totals = todaySales.reduce((acc, item) => {
                acc.petrolSales += toNumber(item.petrolSales);
                acc.petrolLiters += toNumber(item.petrolLiters);
                acc.dieselSales += toNumber(item.dieselSales);
                acc.dieselLiters += toNumber(item.dieselLiters);
                acc.cngSales += toNumber(item.cngSales);
                acc.cngLiters += toNumber(item.cngLiters);
                acc.otherSales += toNumber(item.otherSales);
                acc.vaporRecovery += toNumber(item.vaporRecovery);
                acc.totalSales += toNumber(item.totalSales);
                return acc;
            }, {
                petrolSales: 0, petrolLiters: 0, dieselSales: 0, dieselLiters: 0,
                cngSales: 0, cngLiters: 0, otherSales: 0, vaporRecovery: 0, totalSales: 0
            });
            
            // Set dashboard data based on business type and real data
            switch(parsedData.businessType) {
                case 'petrol-pump':
                    setDashboardData({
                        title: 'Petrol Pump Dashboard',
                        kpiCards: [
                            { title: 'Today\'s Petrol Sales', value: `₹${totals.petrolSales.toFixed(2)}`, change: todaySales.length > 0 ? '+12%' : '0%', icon: '⛽' },
                            { title: 'Today\'s Diesel Sales', value: `₹${totals.dieselSales.toFixed(2)}`, change: todaySales.length > 0 ? '+8%' : '0%', icon: '🛢️' },
                            { title: 'Today\'s CNG Sales', value: `₹${totals.cngSales.toFixed(2)}`, change: todaySales.length > 0 ? '+5%' : '0%', icon: '⛽' },
                            { title: 'Total Sales Today', value: `₹${totals.totalSales.toFixed(2)}`, change: todaySales.length > 0 ? '+10%' : '0%', icon: '�' }
                        ],
                        features: [
                            `Petrol: ${totals.petrolLiters.toFixed(0)}L sold`,
                            `Diesel: ${totals.dieselLiters.toFixed(0)}L sold`,
                            `CNG: ${totals.cngLiters.toFixed(0)}L sold`,
                            `Vapor Recovery: ${totals.vaporRecovery}L`
                        ]
                    });
                    break;
                    
                case 'restaurant':
                    setDashboardData({
                        title: 'Restaurant Dashboard',
                        kpiCards: [
                            { title: 'Today\'s Revenue', value: `₹${totals.totalSales.toFixed(2)}`, change: '+8%', icon: '🍽️' },
                            { title: 'Orders Today', value: todaySales.length.toString(), change: '+15%', icon: '📝' },
                            { title: 'Table Occupancy', value: '78%', change: '+5%', icon: '🪑' },
                            { title: 'Food Cost', value: `₹${(totals.totalSales * 0.3).toFixed(2)}`, change: '-3%', icon: '🥘' }
                        ],
                        features: ['Order Management', 'Table Booking', 'Inventory', 'Staff Management']
                    });
                    break;
                    
                case 'retail':
                    setDashboardData({
                        title: 'Retail Store Dashboard',
                        kpiCards: [
                            { title: 'Today\'s Sales', value: `₹${totals.totalSales.toFixed(2)}`, change: '+15%', icon: '🏪' },
                            { title: 'Items Sold', value: todaySales.length.toString(), change: '+12%', icon: '📦' },
                            { title: 'Customers Today', value: Math.floor(totals.totalSales / 500).toString(), change: '+8%', icon: '👥' },
                            { title: 'Stock Value', value: '₹2,34,567', change: '+5%', icon: '💰' }
                        ],
                        features: ['Sales Tracking', 'Inventory Management', 'Customer Data', 'Analytics']
                    });
                    break;
                    
                case 'service':
                    setDashboardData({
                        title: 'Service Center Dashboard',
                        kpiCards: [
                            { title: 'Today\'s Revenue', value: `₹${totals.totalSales.toFixed(2)}`, change: '+5%', icon: '🔧' },
                            { title: 'Appointments', value: todaySales.length.toString(), change: '+10%', icon: '📅' },
                            { title: 'Services Completed', value: todaySales.length.toString(), change: '+8%', icon: '✅' },
                            { title: 'Parts Sold', value: `₹${totals.otherSales.toFixed(2)}`, change: '+12%', icon: '⚙️' }
                        ],
                        features: ['Appointment Booking', 'Service History', 'Parts Inventory', 'Customer Management']
                    });
                    break;
                    
                case 'multi-business':
                    setDashboardData({
                        title: 'Multi-Business Dashboard',
                        kpiCards: [
                            { title: 'Petrol Pump Sales', value: `₹${totals.petrolSales.toFixed(2)}`, change: '+12%', icon: '⛽' },
                            { title: 'Restaurant Sales', value: `₹${totals.totalSales.toFixed(2)}`, change: '+8%', icon: '🍽️' },
                            { title: 'Retail Store Sales', value: `₹${totals.totalSales.toFixed(2)}`, change: '+15%', icon: '🏪' },
                            { title: 'Service Center', value: `₹${totals.totalSales.toFixed(2)}`, change: '+5%', icon: '🔧' }
                        ],
                        features: ['Multi-Business Analytics', 'Cross-Business Reports', 'Unified Inventory', 'Central Management']
                    });
                    break;
                    
                default:
                    setDashboardData({
                        title: 'General Dashboard',
                        kpiCards: [
                            { title: 'Total Revenue', value: `₹${totals.totalSales.toFixed(2)}`, change: totals.totalSales > 0 ? '+10%' : '0%', icon: '💰' },
                            { title: 'Transactions Today', value: todaySales.length.toString(), change: todaySales.length > 0 ? '+12%' : '0%', icon: '👥' },
                            { title: 'Active Services', value: '4', change: '0%', icon: '🏢' },
                            { title: 'Growth Rate', value: '15%', change: '+3%', icon: '📈' }
                        ],
                        features: ['Business Overview', 'Revenue Analytics', 'Customer Insights', 'Performance Metrics']
                    });
            }
        }
    }, []);

    const kpis = dashboardData.kpiCards || [];
    const totalRevenue = salesData.reduce((sum, item) => sum + toNumber(item.totalSales), 0);
    const revenueHistory = Array.from({ length: 7 }, (_, index) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - index));
        const dayKey = date.toISOString().split('T')[0];
        return salesData
            .filter((sale) => sale.date === dayKey)
            .reduce((sum, sale) => sum + toNumber(sale.totalSales), 0);
    });
    const chartPeak = Math.max(...revenueHistory, 1);
    const chartBars = revenueHistory.length ? revenueHistory.map((value) => Math.max(12, Math.min(100, (value / chartPeak) * 100))) : [20, 28, 34, 42, 38, 52, 46];
    const healthScore = salesData.length ? Math.min(98, Math.max(62, Math.round((totalRevenue / Math.max(1, salesData.length * 1500)) * 100))) : 72;
    const initials = (userBusiness || 'business').slice(0, 2).toUpperCase();

    if (userBusiness === 'petrol-pump') {
        return <PetrolPumpDashboard navigate={navigate} />;
    }

    return (
        <div className={Styles.dashboard}>
            <header className={Styles.header}>
                <div>
                    <p className={Styles.eyebrow}>Overview / Workspace</p>
                    <h1 className={Styles.title}>Good morning, welcome back.</h1>
                    <p className={Styles.subtitle}>Here&apos;s what&apos;s happening with {dashboardData.title || 'your business'} today.</p>
                </div>
                <div className={Styles.headerActions}>
                    <button className={Styles.dateButton}>Last 30 days <span>⌄</span></button>
                    <button className={Styles.primaryButton} onClick={() => navigate('/sales-upload')}><span>+</span> Add record</button>
                </div>
            </header>

            <section className={Styles.kpiCards} aria-label="Business metrics">
                {kpis.map((kpi, index) => (
                    <article key={index} className={`${Styles.kpiCard} ${index === 0 ? Styles.featuredKpi : ''}`}>
                        <div className={Styles.kpiTop}><span className={Styles.kpiLabel}>{kpi.title}</span><span className={Styles.kpiMenu}>•••</span></div>
                        <div className={Styles.kpiValue}>{kpi.value}</div>
                        <div className={Styles.kpiFoot}><span className={Styles.positive}>↗ {kpi.change}</span><span>vs last period</span></div>
                    </article>
                ))}
            </section>

            <section className={Styles.mainGrid}>
                <article className={`${Styles.panel} ${Styles.revenuePanel}`}>
                    <div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Revenue overview</p><h2>Sales performance</h2></div><button className={Styles.ghostButton}>Weekly <span>⌄</span></button></div>
                    <div className={Styles.revenueTotal}>{formatCurrencyInr(totalRevenue)} <span className={Styles.positive}>↗ {salesData.length ? 'Live activity' : 'No sales yet'}</span></div>
                    <div className={Styles.chart} aria-label="Sales trend chart"><div className={Styles.chartGrid}><i></i><i></i><i></i><i></i></div><div className={Styles.bars}>{chartBars.map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index === chartBars.length - 1 ? Styles.highlightBar : ''}></span>)}</div></div>
                    <div className={Styles.chartLabels}><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </article>

                <article className={Styles.panel}>
                    <div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Pipeline</p><h2>Business health</h2></div><span className={Styles.liveDot}>Live</span></div>
                    <div className={Styles.healthScore}><strong>{healthScore}</strong><span>/ 100</span><div className={Styles.scoreRing}><b></b></div></div>
                    <p className={Styles.healthCopy}>{salesData.length ? 'Your business is performing based on the latest recorded sales activity.' : 'No recent sales are recorded yet. Add a sale to begin tracking performance.'}</p>
                    <div className={Styles.healthRows}><div><span>Sales velocity</span><b>{salesData.length ? 'Active' : 'Waiting'}</b></div><div><span>Inventory health</span><b>{salesData.length ? 'Stable' : 'No data'}</b></div><div><span>Customer activity</span><b>{salesData.length ? `${salesData.length} records` : '0 records'}</b></div></div>
                </article>
            </section>

            <section className={Styles.bottomGrid}>
                <article className={Styles.panel}>
                    <div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Latest activity</p><h2>Recent transactions</h2></div><button className={Styles.linkButton} onClick={() => navigate('/transactions')}>View all →</button></div>
                    <div className={Styles.activityList}>{(salesData.length ? salesData.slice(0, 4) : [{ id: 1, customer: 'No records yet', totalSales: 0, date: 'Start by adding a sale' }]).map((sale, index) => <div className={Styles.activityRow} key={sale.id || index}><span className={Styles.activityAvatar}>{index === 0 && salesData.length ? '₹' : initials}</span><div><strong>{sale.customer || 'Walk-in customer'}</strong><small>{sale.date || 'Today'} · {salesData.length ? 'Sales record' : 'No activity'}</small></div><b>₹{parseFloat(sale.totalSales || 0).toLocaleString('en-IN')}</b></div>)}</div>
                </article>
                <article className={Styles.panel}>
                    <div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Shortcuts</p><h2>Quick actions</h2></div></div>
                    <div className={Styles.quickActions}><button onClick={() => navigate('/sales-upload')}><span>↗</span>Record a sale</button><button onClick={() => navigate('/reports')}><span>▤</span>Open reports</button><button onClick={() => navigate('/analytics')}><span>⌁</span>View analytics</button><button onClick={() => navigate('/customers')}><span>◌</span>Manage customers</button></div>
                </article>
            </section>

            <div className={ThoughtsStyles.feedGrid}><BusinessThoughts businessType={userBusiness} /><BusinessNews businessType={userBusiness} /></div>
        </div>
    );
};

export default BusinessDashboard;

function PetrolPumpDashboard({ navigate }) {
    const [range, setRange] = useState('today');
    const [data, setData] = useState(() => getPetrolPumpData());
    const refresh = () => setData(getPetrolPumpData());

    useEffect(() => {
        seedPetrolPumpData();
        refresh();
        window.addEventListener('petrolPumpDataChanged', refresh);
        return () => window.removeEventListener('petrolPumpDataChanged', refresh);
    }, []);

    const now = new Date();
    const start = new Date(now);
    if (range === 'week') start.setDate(now.getDate() - 6);
    if (range === 'month') start.setDate(now.getDate() - 29);
    start.setHours(0, 0, 0, 0);
    const currentUser = JSON.parse(localStorage.getItem('userData') || '{}');
    const currentUserId = currentUser.id || currentUser.userId;
    const legacySales = JSON.parse(localStorage.getItem('salesData') || '[]').filter((sale) => sale.userId === currentUserId);
    const normalizedSales = [...data.sales, ...legacySales.filter((legacy) => !data.sales.some((sale) => sale.id === legacy.id)).map((legacy) => ({
        id: legacy.id,
        date: legacy.date,
        fuelId: legacy.petrolLiters ? 'petrol' : legacy.dieselLiters ? 'diesel' : 'cng',
        fuelName: legacy.petrolLiters ? 'Petrol' : legacy.dieselLiters ? 'Diesel' : 'CNG',
        quantity: Number(legacy.petrolLiters || legacy.dieselLiters || legacy.cngLiters || 0),
        amount: Number(legacy.totalSales || 0),
        paymentMethod: legacy.paymentMethod || 'cash',
        nozzle: legacy.nozzle || ''
    }))];
    const filteredSales = normalizedSales.filter((sale) => new Date(`${sale.date}T00:00:00`) >= start);
    const revenue = filteredSales.reduce((sum, sale) => sum + Number(sale.amount || 0), 0);
    const liters = filteredSales.reduce((sum, sale) => sum + Number(sale.quantity || 0), 0);
    const paymentTotals = filteredSales.reduce((totals, sale) => {
        totals[sale.paymentMethod] = (totals[sale.paymentMethod] || 0) + Number(sale.amount || 0);
        return totals;
    }, {});
    const legacyStock = JSON.parse(localStorage.getItem('stockData') || '[]').filter((stock) => stock.userId === currentUserId);
    const fuelTotals = data.fuels.map((fuel) => ({
        ...fuel,
        liters: filteredSales.filter((sale) => sale.fuelId === fuel.id).reduce((sum, sale) => sum + Number(sale.quantity || 0), 0),
        revenue: filteredSales.filter((sale) => sale.fuelId === fuel.id).reduce((sum, sale) => sum + Number(sale.amount || 0), 0),
        stock: data.inventory.find((item) => item.fuelId === fuel.id)?.current || legacyStock.find((stock) => stock.fuelType?.toLowerCase() === fuel.name.toLowerCase())?.currentStock || 0
    }));
    const lowStock = fuelTotals.filter((fuel) => fuel.stock <= fuel.reorderLevel);
    const formatCurrency = (value) => formatCurrencyInr(value);
    const rangeLabel = range === 'today' ? 'Today' : range === 'week' ? 'Last 7 days' : 'Last 30 days';

    return <div className={Styles.dashboard}>
        <header className={Styles.header}>
            <div><p className={Styles.eyebrow}>Petrol pump / Operations</p><h1 className={Styles.title}>Station overview</h1><p className={Styles.subtitle}>Live sales, tank inventory, and collection control for your station.</p></div>
            <div className={Styles.headerActions}><div className={Styles.rangeSelector} role="group" aria-label="Sales period">{[['today', 'Today'], ['week', '7 days'], ['month', '30 days']].map(([value, label]) => <button key={value} className={range === value ? Styles.selectedRange : ''} onClick={() => setRange(value)}>{label}</button>)}</div><button className={`${Styles.primaryButton} ${Styles.operationButton}`} onClick={() => navigate('/petrol-operations')}><FaClipboardList /> <span>Operations</span></button></div>
        </header>

        <section className={Styles.kpiCards} aria-label="Petrol pump metrics"><MetricCard label={`${rangeLabel} revenue`} value={formatCurrency(revenue)} detail={`${filteredSales.length} recorded sales`} /><MetricCard label="Fuel dispensed" value={`${liters.toFixed(1)} L`} detail="Across all fuel types" /><MetricCard label="Tank alerts" value={lowStock.length} detail={lowStock.length ? 'Attention required' : 'All tanks above reorder'} alert={lowStock.length > 0} /><MetricCard label="Payment collected" value={formatCurrency(Object.values(paymentTotals).reduce((sum, amount) => sum + amount, 0))} detail="Cash, UPI, card and credit" /></section>

        <section className={Styles.stationGrid}><article className={Styles.panel}><div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Inventory control</p><h2>Tank levels</h2></div><button className={Styles.linkButton} onClick={() => navigate('/petrol-operations')}>Manage stock →</button></div><div className={Styles.tankDashboard}>{fuelTotals.map((fuel) => { const percent = fuel.capacity ? Math.min(100, fuel.stock / fuel.capacity * 100) : 0; const isLow = fuel.stock <= fuel.reorderLevel; return <div className={Styles.tankCard} key={fuel.id}><div className={Styles.tankCardHeader}><strong>{fuel.name}</strong><span className={isLow ? Styles.statusWarn : Styles.statusGood}>{isLow ? 'Reorder' : 'Healthy'}</span></div><div className={Styles.tankProgress}><i style={{ width: `${percent}%` }}></i></div><div className={Styles.tankMeta}><span>{fuel.stock.toFixed(0)} {fuel.unit}</span><span>{percent.toFixed(0)}% of {fuel.capacity.toLocaleString('en-IN')} {fuel.unit}</span></div><div className={Styles.tankSales}>{fuel.liters.toFixed(1)} {fuel.unit} sold · {formatCurrency(fuel.revenue)}</div></div>; })}</div></article><article className={Styles.panel}><div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Collections</p><h2>Payment mix</h2></div><span className={Styles.periodLabel}>{rangeLabel}</span></div>{Object.entries(paymentTotals).length ? Object.entries(paymentTotals).map(([method, amount]) => <div className={Styles.paymentRow} key={method}><span>{method}</span><strong>{formatCurrency(amount)}</strong><small>{revenue ? `${(amount / revenue * 100).toFixed(0)}%` : '0%'}</small></div>) : <div className={Styles.emptyState}>No payments recorded for {rangeLabel.toLowerCase()}.</div>}<button className={Styles.secondaryAction} onClick={() => navigate('/petrol-operations')}>Open daily controls</button></article></section>

        <section className={Styles.panel}><div className={Styles.panelHeader}><div><p className={Styles.panelKicker}>Operations log</p><h2>Recent fuel sales</h2></div><span className={Styles.periodLabel}>{rangeLabel}</span></div><div className={Styles.salesTable}><div className={Styles.salesTableHead}><span>Fuel</span><span>Quantity</span><span>Payment</span><span>Amount</span></div>{filteredSales.slice().reverse().slice(0, 8).map((sale) => <div className={Styles.salesTableRow} key={sale.id}><span><strong>{sale.fuelName}</strong><small>{sale.date} {sale.nozzle ? `· ${sale.nozzle}` : ''}</small></span><span>{sale.quantity.toFixed(1)} L</span><span className={Styles.capitalize}>{sale.paymentMethod}</span><strong>{formatCurrency(sale.amount)}</strong></div>)}{!filteredSales.length && <div className={Styles.emptyState}>No fuel sales recorded for {rangeLabel.toLowerCase()}. Use Operations to record the first sale.</div>}</div></section>
        <div className={ThoughtsStyles.feedGrid}><BusinessThoughts businessType="petrol-pump" /><BusinessNews businessType="petrol-pump" /></div>
    </div>;
}

function MetricCard({ label, value, detail, alert }) {
    return <article className={`${Styles.kpiCard} ${alert ? Styles.alertKpi : ''}`}><div className={Styles.kpiTop}><span className={Styles.kpiLabel}>{label}</span><span className={Styles.kpiMark}>{alert ? '!' : '•'}</span></div><div className={Styles.kpiValue}>{value}</div><div className={Styles.kpiFoot}><span>{detail}</span></div></article>;
}
