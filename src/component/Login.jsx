import Styles from '../styles/Login.module.css'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate login process
        setTimeout(() => {
            // Check if user exists in localStorage
            const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            console.log('Login - All Registered Users:', existingUsers);
            console.log('Login - Looking for email:', formData.email);
            
            // Debug: Check each user's email
            existingUsers.forEach((user, index) => {
                console.log(`Login - User ${index} email: "${user.email}" (type: ${typeof user.email})`);
                console.log(`Login - Looking for: "${formData.email}" (type: ${typeof formData.email})`);
                console.log(`Login - Email match: ${user.email === formData.email}`);
            });
            
            const existingUser = existingUsers.find(user => user.email === formData.email);
            console.log('Login - Found Existing User:', existingUser);
            
            let userData;
            if (existingUser) {
                // User exists, load their data
                userData = {
                    ...existingUser,
                    lastLogin: new Date().toLocaleString()
                };
                console.log('Login - Loaded User Data:', userData);
            } else {
                // Create new user data for login
                userData = {
                    id: Date.now().toString(),
                    userId: Date.now().toString(),
                    name: formData.email.split('@')[0],
                    email: formData.email,
                    businessName: 'My Business',
                    businessType: 'petrol-pump',
                    role: 'Business Owner',
                    joinDate: new Date().toISOString().split('T')[0],
                    lastLogin: new Date().toLocaleString()
                };
                
                console.log('Login - Created New User Data:', userData);
                
                // Save new user
                existingUsers.push(userData);
                localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
            }
            
            // Store login status and user data
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', formData.email);
            localStorage.setItem('userData', JSON.stringify(userData));
            
            console.log('Login - Stored userData:', JSON.parse(localStorage.getItem('userData')));
            
            // Clear any old data to ensure fresh start
            clearUserData(userData.id || userData.userId);
            
            // Redirect to dashboard
            navigate('/dashboard');
            setIsLoading(false);
        }, 1500);
    };

    const clearUserData = (userId) => {
        // Clear all user-specific data for fresh start
        if (userId) {
            console.log('Login - Clearing data for userId:', userId);
            
            // Keep existing data but ensure it's filtered by user ID
            const keys = ['restaurantOrders', 'restaurantCustomers', 'restaurantStock', 'salesData', 'stockData'];
            keys.forEach(key => {
                const data = JSON.parse(localStorage.getItem(key) || '[]');
                console.log(`Login - ${key} before filtering:`, data);
                
                // Filter data to ensure only this user's data remains
                const filteredData = data.filter(item => {
                    // Keep items with no userId OR items that belong to current user
                    return !item.userId || item.userId === userId;
                });
                console.log(`Login - ${key} after filtering:`, filteredData);
                
                localStorage.setItem(key, JSON.stringify(filteredData));
            });
        }
    };

    const handleSocialLogin = (provider) => {
        // Simulate social login with proper user creation
        const email = `user@${provider}.com`;
        const uniqueUserId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        
        // Check if user already exists
        const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = existingUsers.find(user => user.email === email);
        
        let userData;
        if (existingUser) {
            userData = {
                ...existingUser,
                lastLogin: new Date().toLocaleString()
            };
        } else {
            userData = {
                id: uniqueUserId,
                userId: uniqueUserId,
                name: `${provider} User`,
                email: email,
                businessName: 'My Business',
                businessType: 'petrol-pump',
                role: 'Business Owner',
                joinDate: new Date().toISOString().split('T')[0],
                lastLogin: new Date().toLocaleString()
            };
            
            existingUsers.push(userData);
            localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
        }
        
        // Store login status and user data
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Clear any old data
        clearUserData(userData.id || userData.userId);
        
        navigate('/dashboard');
    };

    return (
        <div className={Styles.login}>
            <div className={Styles.loginContainer}>
                <div className={Styles.loginCard}>
                    <h1 className={Styles.title}>Login</h1>
                    <p className={Styles.subtitle}>Welcome back to BizPulse</p>
                    
                    <form className={Styles.form} onSubmit={handleSubmit}>
                        <div className={Styles.formGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required 
                            />
                        </div>
                        
                        <div className={Styles.formGroup}>
                            <label htmlFor="password">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                name="password" 
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required 
                            />
                        </div>
                        
                        <div className={Styles.formOptions}>
                            <label className={Styles.checkbox}>
                                <input type="checkbox" name="remember" />
                                <span className={Styles.checkmark}></span>
                                Remember me
                            </label>
                            <a href="#" className={Styles.forgotPassword}>Forgot Password?</a>
                        </div>
                        
                        <button type="submit" className={Styles.loginBtn} disabled={isLoading}>
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                        
                        <div className={Styles.divider}>
                            <span>OR</span>
                        </div>
                        
                        <div className={Styles.socialLogin}>
                            <button 
                                type="button" 
                                className={Styles.socialBtn}
                                onClick={() => handleSocialLogin('google')}
                            >
                                <span className={Styles.googleIcon}>G</span>
                                Login with Google
                            </button>
                            <button 
                                type="button" 
                                className={Styles.socialBtn}
                                onClick={() => handleSocialLogin('microsoft')}
                            >
                                <span className={Styles.microsoftIcon}>M</span>
                                Login with Microsoft
                            </button>
                        </div>
                        
                        <p className={Styles.signup}>
                            Don't have an account? 
                            <button type="button" onClick={() => navigate('/Signup')} className={Styles.signupLink}>
                                Sign up
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
