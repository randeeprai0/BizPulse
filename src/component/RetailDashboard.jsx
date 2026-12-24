import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Styles from '../styles/RetailDashboard.module.css'
import ThoughtsStyles from '../styles/BusinessThoughts.module.css'
import BusinessThoughts from './BusinessThoughts'
import BusinessNews from './BusinessNews'
import { computeCustomerEstimate, formatCurrencyInr, getSalesForCurrentUser, getTodaySales, toNumber } from '../utils/businessMetrics'

const RetailDashboard = () => {
    const navigate = useNavigate();
    const [userBusiness, setUserBusiness] = useState('');
    const [businessName, setBusinessName] = useState('');
    const [, setCurrentUserId] = useState('');
    const [retailData, setRetailData] = useState({
        todaySales: 0,
        todayOrders: 0,
        totalCustomers: 0,
        avgOrderValue: 0,
        topProducts: [],
        lowStock: [],
        staffOnDuty: 8,
        storeCapacity: 85
    });

    useEffect(() => {
        // Get user data
        const userData = localStorage.getItem('userData');
        if (userData) {
            const parsedData = JSON.parse(userData);
            setUserBusiness(parsedData.businessType);
            
            // Set business name with proper fallbacks
            let businessName = parsedData.businessName;
            if (!businessName) {
                businessName = parsedData.retailName || 'My Retail Store';
            }
            setBusinessName(businessName);
            setCurrentUserId(parsedData.id || parsedData.userId);
        }

        // Load retail-specific data
        loadRetailData();
    }, []);

    const loadRetailData = () => {
        const userData = localStorage.getItem('userData');
        if (!userData) return;

        const parsedUserData = JSON.parse(userData);
        const userId = parsedUserData.id || parsedUserData.userId;
        const sales = getSalesForCurrentUser();
        const todaySales = getTodaySales(sales);
        const totalRevenue = todaySales.reduce((sum, item) => sum + toNumber(item.totalSales), 0);
        const totalOrders = todaySales.length;
        const avgOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        const stockData = JSON.parse(localStorage.getItem('stockData') || '[]').filter((item) => item.userId === userId);
        const lowStock = stockData
            .filter((item) => Number(item.currentStock ?? item.quantity ?? 0) <= Number(item.minStock ?? item.reorderLevel ?? 0))
            .slice(0, 3)
            .map((item) => ({
                name: item.fuelType || item.productName || 'Inventory item',
                current: Number(item.currentStock ?? item.quantity ?? 0),
                min: Number(item.minStock ?? item.reorderLevel ?? 0),
                status: Number(item.currentStock ?? item.quantity ?? 0) <= Number(item.minStock ?? item.reorderLevel ?? 0) / 2 ? 'critical' : 'warning'
            }));

        const topProducts = todaySales.length
            ? todaySales.slice(0, 4).map((sale, index) => ({
                name: sale.customer || sale.notes || `Transaction ${index + 1}`,
                sales: sale.items?.length || 1,
                revenue: toNumber(sale.totalSales),
                stock: Math.max(1, 20 - index)
            }))
            : [];

        setRetailData(prev => ({
            ...prev,
            todaySales: totalRevenue,
            todayOrders: totalOrders,
            avgOrderValue: avgOrder,
            totalCustomers: computeCustomerEstimate(sales),
            topProducts,
            lowStock
        }));
    };

    const formatCurrency = (amount) => formatCurrencyInr(amount);

    return (
        <div className={Styles.retailDashboard}>
            <div className={Styles.container}>
                <div className={Styles.header}>
                    <div>
                        <h1>{businessName}</h1>
                        <p className={Styles.subtitle}>Retail Store Dashboard</p>
                    </div>
                    <div className={Styles.businessBadge}>
                        Business Type: <span>Retail</span>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className={Styles.kpiGrid}>
                    <div className={Styles.kpiCard}>
                        <div className={Styles.kpiIcon}>💰</div>
                        <div className={Styles.kpiContent}>
                            <h3>Today's Sales</h3>
                            <p>{formatCurrency(retailData.todaySales)}</p>
                            <span className={Styles.kpiChange}>+15% from yesterday</span>
                        </div>
                    </div>

                    <div className={Styles.kpiCard}>
                        <div className={Styles.kpiIcon}>📦</div>
                        <div className={Styles.kpiContent}>
                            <h3>Orders Today</h3>
                            <p>{retailData.todayOrders}</p>
                            <span className={Styles.kpiChange}>+8% from yesterday</span>
                        </div>
                    </div>

                    <div className={Styles.kpiCard}>
                        <div className={Styles.kpiIcon}>👥</div>
                        <div className={Styles.kpiContent}>
                            <h3>Customers Today</h3>
                            <p>{retailData.totalCustomers}</p>
                            <span className={Styles.kpiChange}>+12% from yesterday</span>
                        </div>
                    </div>

                    <div className={Styles.kpiCard}>
                        <div className={Styles.kpiIcon}>📊</div>
                        <div className={Styles.kpiContent}>
                            <h3>Avg Order Value</h3>
                            <p>{formatCurrency(retailData.avgOrderValue)}</p>
                            <span className={Styles.kpiChange}>+5% from yesterday</span>
                        </div>
                    </div>
                </div>

                {/* Top Products */}
                <div className={Styles.topProducts}>
                    <h2>Top Selling Products</h2>
                    <div className={Styles.productsGrid}>
                        {retailData.topProducts.length ? retailData.topProducts.map((product, index) => (
                            <div key={index} className={Styles.productCard}>
                                <div className={Styles.productInfo}>
                                    <h4>{product.name}</h4>
                                    <p>{product.sales} units sold</p>
                                    <span className={Styles.stockBadge}>
                                        Stock: {product.stock}
                                    </span>
                                </div>
                                <div className={Styles.productRevenue}>
                                    <p>{formatCurrency(product.revenue)}</p>
                                </div>
                            </div>
                        )) : (
                            <div className={Styles.emptyState}>No sales recorded yet. Add a sale to start seeing product performance.</div>
                        )}
                    </div>
                </div>

                {/* Inventory Alerts */}
                <div className={Styles.inventoryAlerts}>
                    <h2>Inventory Alerts</h2>
                    <div className={Styles.alertsGrid}>
                        {retailData.lowStock.length ? retailData.lowStock.map((item, index) => (
                            <div key={index} className={`${Styles.alertCard} ${Styles[item.status]}`}>
                                <div className={Styles.alertIcon}>
                                    {item.status === 'critical' ? '⚠️' : '⚡'}
                                </div>
                                <div className={Styles.alertContent}>
                                    <h4>{item.name}</h4>
                                    <p>
                                        {item.status === 'critical' ? 
                                            `Critical: Only ${item.current} left (Min: ${item.min})` :
                                            `Low: ${item.current} left (Min: ${item.min})`
                                        }
                                    </p>
                                    <button className={Styles.alertBtn}>
                                        Reorder Now
                                    </button>
                                </div>
                            </div>
                        )) : (
                            <div className={Styles.emptyState}>No inventory alerts. Stock levels are in a healthy range.</div>
                        )}
                    </div>
                </div>

                {/* Store Status */}
                <div className={Styles.storeStatus}>
                    <h2>Store Status</h2>
                    <div className={Styles.statusGrid}>
                        <div className={Styles.statusCard}>
                            <h4>Store Capacity</h4>
                            <p>{retailData.storeCapacity}%</p>
                            <div className={Styles.progressBar}>
                                <div 
                                    className={Styles.progressFill}
                                    style={{ width: `${retailData.storeCapacity}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className={Styles.statusCard}>
                            <h4>Staff on Duty</h4>
                            <p>{retailData.staffOnDuty} members</p>
                            <span className={Styles.statusBadge}>Fully Staffed</span>
                        </div>
                        <div className={Styles.statusCard}>
                            <h4>Peak Hours</h4>
                            <p>2:00 PM - 6:00 PM</p>
                            <span className={Styles.statusBadge}>High Traffic</span>
                        </div>
                        <div className={Styles.statusCard}>
                            <h4>Security</h4>
                            <p>All Systems Active</p>
                            <span className={Styles.statusBadge}>Secured</span>
                        </div>
                    </div>
                </div>

                {/* Feed Grid wrapping Business Thoughts & News */}
                <div className={ThoughtsStyles.feedGrid}>
                    <BusinessThoughts businessType={userBusiness} />
                    <BusinessNews businessType={userBusiness} />
                </div>

                {/* Quick Actions */}
                <div className={Styles.quickActions}>
                    <h2>Quick Actions</h2>
                    <div className={Styles.actionsGrid}>
                        <button className={Styles.actionBtn} onClick={() => navigate('/sales-upload')}>
                            <span className={Styles.btnIcon}>🛒</span>
                            <span>New Sale</span>
                        </button>
                        <button className={Styles.actionBtn} onClick={() => navigate('/stock-management')}>
                            <span className={Styles.btnIcon}>📦</span>
                            <span>Inventory</span>
                        </button>
                        <button className={Styles.actionBtn} onClick={() => navigate('/customers')}>
                            <span className={Styles.btnIcon}>👥</span>
                            <span>Customers</span>
                        </button>
                        <button className={Styles.actionBtn} onClick={() => navigate('/reports')}>
                            <span className={Styles.btnIcon}>📊</span>
                            <span>Reports</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RetailDashboard;
