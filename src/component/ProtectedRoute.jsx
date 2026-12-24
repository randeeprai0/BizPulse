import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const developerMode = localStorage.getItem('developerMode') === 'true';
        
        if (isLoggedIn !== 'true' && !developerMode) {
            // Show alert and redirect to signup
            alert('Please create an account or login to access this page.');
            navigate('/Signup');
        }
    }, [navigate]);

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const developerMode = localStorage.getItem('developerMode') === 'true';
    return isLoggedIn === 'true' || developerMode ? children : null;
};

export default ProtectedRoute;
