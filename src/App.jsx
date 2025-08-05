import { useState, useEffect } from 'react'
import './App.css'
import LoginSignup from './components/LoginSignup'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import Rewards from './components/Rewards'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState('dashboard')

  useEffect(() => {
    const savedUserData = localStorage.getItem('userData')
    if (savedUserData) {
      try {
        const parsedUserData = JSON.parse(savedUserData)
        setUserData(parsedUserData)
        setIsLoggedIn(true)
      } catch (error) {
        console.error('Error parsing saved user data:', error)
        localStorage.removeItem('userData')
      }
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (userData) => {
    localStorage.setItem('userData', JSON.stringify(userData))
    setUserData(userData)
    setIsLoggedIn(true)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('userData')
    setUserData(null)
    setIsLoggedIn(false)
    setCurrentPage('dashboard')
  }

  const handleNavigation = (page) => {
    setCurrentPage(page)
  }

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'profile':
        return <Profile userData={userData} onLogout={handleLogout} onNavigation={handleNavigation} />
      case 'rewards':
        return <Rewards userData={userData} onLogout={handleLogout} onNavigation={handleNavigation} />
      case 'dashboard':
      default:
        return <Dashboard userData={userData} onLogout={handleLogout} onNavigation={handleNavigation} />
    }
  }

  return (
    <div className="App">
      {!isLoggedIn ? (
        <LoginSignup onLogin={handleLogin} />
      ) : (
        renderPage()
      )}
    </div>
  )
}

export default App
