
import './App.css'
import TopNav from './component/TopNav'
import DynamicSideBar from './component/DynamicSideBar'
import { BrowserRouter } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { initTheme } from './utils/theme'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    initTheme();
  }, []);


  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem('isLoggedIn');
      setIsLoggedIn(loginStatus === 'true');
    };

    // Initial check
    checkLoginStatus();

    // Listen for storage changes (for login/logout)
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically (for same-tab updates)
    const interval = setInterval(checkLoginStatus, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        {isLoggedIn && <DynamicSideBar />}
        <div className="main-content" style={{marginLeft: isLoggedIn ? '250px' : '0'}}>
          <TopNav />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
