import { Routes, Route, Link } from 'react-router-dom'
import { lazy, Suspense, useState, useEffect } from 'react'
import AuthGuard from './AuthGuard'
import Styles from '../styles/TopNav.module.css'
import { getTheme, setTheme } from '../utils/theme'

const Home = lazy(() => import('./Home'))
const BusinessDashboard = lazy(() => import('./BusinessDashboard'))
const RestaurantDashboard = lazy(() => import('./RestaurantDashboard'))
const RetailDashboard = lazy(() => import('./RetailDashboard'))
const ServiceDashboard = lazy(() => import('./ServiceDashboard'))
const SalesUpload = lazy(() => import('./SalesUpload'))
const Analytics = lazy(() => import('./Analytics'))
const StockManagement = lazy(() => import('./StockManagement'))
const FuelSales = lazy(() => import('./FuelSales'))
const Transactions = lazy(() => import('./Transactions'))
const Reports = lazy(() => import('./Reports'))
const Settings = lazy(() => import('./Settings'))
const RestaurantOrderManagement = lazy(() => import('./RestaurantOrderManagement'))
const RestaurantBilling = lazy(() => import('./RestaurantBilling'))
const RestaurantMenuManagement = lazy(() => import('./RestaurantMenuManagement'))
const RestaurantStockManagement = lazy(() => import('./RestaurantStockManagement'))
const RestaurantStaffManagement = lazy(() => import('./RestaurantStaffManagement'))
const RestaurantTableManagement = lazy(() => import('./RestaurantTableManagement'))
const ExpenseManagement = lazy(() => import('./ExpenseManagement'))
const CustomerManagement = lazy(() => import('./CustomerManagement'))
const StaffManagement = lazy(() => import('./StaffManagement'))
const Profile = lazy(() => import('./Profile'))
const About = lazy(() => import('./About'))
const Contact = lazy(() => import('./Contact'))
const Login = lazy(() => import('./Login'))
const Signup = lazy(() => import('./Signup'))

const TopNav = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [themeMode, setThemeMode] = useState('system');

    useEffect(() => {
        setThemeMode(getTheme());
        const handleThemeChange = () => {
            setThemeMode(getTheme());
        };
        window.addEventListener('themeChanged', handleThemeChange);
        return () => window.removeEventListener('themeChanged', handleThemeChange);
    }, []);

    const handleQuickThemeToggle = () => {
        const current = getTheme();
        let next = 'light';
        if (current === 'light') {
            next = 'dark';
        } else if (current === 'dark') {
            next = 'system';
        }
        setTheme(next);
    };

    useEffect(() => {
        const loginStatus = localStorage.getItem('isLoggedIn');
        setIsLoggedIn(loginStatus === 'true');
    }, []);

    useEffect(() => {
        const handleStorageChange = () => {
            const loginStatus = localStorage.getItem('isLoggedIn');
            setIsLoggedIn(loginStatus === 'true');
        };

        window.addEventListener('storage', handleStorageChange);
        window.addEventListener('bizpulse:auth-changed', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('bizpulse:auth-changed', handleStorageChange);
        };
    }, []);

    return (
        <>
            <div className={Styles.topnav}>
                <Link to="/">Home</Link>
                <Link to="/About">About</Link>
                <Link to="/Contact">Contact</Link>
                {isLoggedIn ? (
                    <Link to="/Profile">Profile</Link>
                ) : (
                    <>
                        <Link to="/Login">Login</Link>
                        <Link to="/Signup">Sign Up</Link>
                    </>
                )}
                <button 
                    className={Styles.themeToggleBtn} 
                    onClick={handleQuickThemeToggle}
                    title={`Theme: ${themeMode.charAt(0).toUpperCase() + themeMode.slice(1)} (Click to switch)`}
                    aria-label="Toggle App Theme"
                >
                    {themeMode === 'light' && '☀️'}
                    {themeMode === 'dark' && '🌙'}
                    {themeMode === 'system' && '⚙️'}
                </button>
            </div>
            <div className={Styles['nav-content']}>
            <Suspense fallback={<div className={Styles.loading}>Loading...</div>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={
                    <AuthGuard>
                        <BusinessDashboard />
                    </AuthGuard>
                } />
                <Route path="/restaurant-dashboard" element={
                    <AuthGuard>
                        <RestaurantDashboard />
                    </AuthGuard>
                } />
                <Route path="/retail-dashboard" element={
                    <AuthGuard>
                        <RetailDashboard />
                    </AuthGuard>
                } />
                <Route path="/service-dashboard" element={
                    <AuthGuard>
                        <ServiceDashboard />
                    </AuthGuard>
                } />
                <Route path="/sales-upload" element={
                    <AuthGuard>
                        <SalesUpload />
                    </AuthGuard>
                } />
                <Route path="/analytics" element={
                    <AuthGuard>
                        <Analytics />
                    </AuthGuard>
                } />
                <Route path="/stock" element={
                    <AuthGuard>
                        <StockManagement />
                    </AuthGuard>
                } />
                <Route path="/stock-management" element={
                    <AuthGuard>
                        <StockManagement />
                    </AuthGuard>
                } />
                <Route path="/fuel-sales" element={
                    <AuthGuard>
                        <FuelSales />
                    </AuthGuard>
                } />
                <Route path="/transactions" element={
                    <AuthGuard>
                        <Transactions />
                    </AuthGuard>
                } />
                <Route path="/reports" element={
                    <AuthGuard>
                        <Reports />
                    </AuthGuard>
                } />
                <Route path="/settings" element={
                    <AuthGuard>
                        <Settings />
                    </AuthGuard>
                } />
                <Route path="/order-management" element={
                    <AuthGuard>
                        <RestaurantOrderManagement />
                    </AuthGuard>
                } />
                <Route path="/restaurant-orders" element={
                    <AuthGuard>
                        <RestaurantOrderManagement />
                    </AuthGuard>
                } />
                <Route path="/billing" element={
                    <AuthGuard>
                        <RestaurantBilling />
                    </AuthGuard>
                } />
                <Route path="/restaurant-billing" element={
                    <AuthGuard>
                        <RestaurantBilling />
                    </AuthGuard>
                } />
                <Route path="/menu-management" element={
                    <AuthGuard>
                        <RestaurantMenuManagement />
                    </AuthGuard>
                } />
                <Route path="/tables" element={
                    <AuthGuard>
                        <RestaurantTableManagement />
                    </AuthGuard>
                } />
                <Route path="/staff" element={
                    <AuthGuard>
                        <RestaurantStaffManagement />
                    </AuthGuard>
                } />
                <Route path="/restaurant-staff" element={
                    <AuthGuard>
                        <RestaurantStaffManagement />
                    </AuthGuard>
                } />
                <Route path="/restaurant-stock" element={
                    <AuthGuard>
                        <RestaurantStockManagement />
                    </AuthGuard>
                } />
                <Route path="/expenses" element={
                    <AuthGuard>
                        <ExpenseManagement />
                    </AuthGuard>
                } />
                <Route path="/customers" element={
                    <AuthGuard>
                        <CustomerManagement />
                    </AuthGuard>
                } />
                <Route path="/staff-management" element={
                    <AuthGuard>
                        <StaffManagement />
                    </AuthGuard>
                } />
                <Route path="/Profile" element={
                    <AuthGuard>
                        <Profile />
                    </AuthGuard>
                } />
                <Route path="/About" element={<About />} />
                <Route path="/Contact" element={<Contact />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Signup" element={<Signup />} />
            </Routes>
            </Suspense>
            </div>
        </>
    );
}
export default TopNav;