import { useState } from 'react'
import './Navbar.css'

const Navbar = ({ userData, onLogout, currentPage = 'dashboard', onNavigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const formatLoginTime = (loginTime) => {
    if (!loginTime) return 'Unknown'
    const date = new Date(loginTime)
    return date.toLocaleString()
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLogout = () => {
    setIsMenuOpen(false)
    onLogout()
  }

  const handleNavigation = (page) => {
    if (onNavigation) {
      onNavigation(page)
    }
    setIsMenuOpen(false)
  }

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'rewards', label: 'Rewards', icon: '🏆', path: '/rewards' },
    { id: 'profile', label: 'Profile', icon: '👤', path: '/profile' },
  ]

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2 onClick={() => handleNavigation('dashboard')}>Intern Rewards</h2>
      </div>

      {userData && (
        <>
          {/* Desktop Navigation */}
          <div className="nav-links desktop-nav">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNavigation(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="nav-user">
            <div className="user-info">
              <span>Welcome, {userData.name}!</span>
              <small>Logged in: {formatLoginTime(userData.loginTime)}</small>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
          </button>

          {/* Mobile Navigation */}
          <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
            <div className="mobile-nav-header">
              <span>Menu</span>
              <button className="close-menu-btn" onClick={toggleMenu}>
                ✕
              </button>
            </div>
            <div className="mobile-nav-links">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => handleNavigation(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mobile-user-info">
              <div className="user-details">
                <strong>{userData.name}</strong>
                <small>{userData.email}</small>
                <small>Referral: {userData.referralCode}</small>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  )
}

export default Navbar 