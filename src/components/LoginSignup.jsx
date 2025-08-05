import { useState, useEffect } from 'react'
import './LoginSignup.css'

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Clear errors when switching between login/signup
  useEffect(() => {
    setErrors({})
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })
  }, [isLogin])

  const validateForm = () => {
    const newErrors = {}

    if (!isLogin && !formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Dummy authentication - create user data
    const userData = {
      name: formData.name || 'Demo User', // Use provided name or fallback
      email: formData.email,
      referralCode: `${(formData.name || 'demo').toLowerCase()}2025`,
      totalDonations: Math.floor(Math.random() * 5000), // Random donation amount for demo
      loginTime: new Date().toISOString()
    }

    onLogin(userData)
    setIsSubmitting(false)
  }

  const handleDemoLogin = () => {
    const demoUserData = {
      name: 'Demo User',
      email: 'demo@example.com',
      referralCode: 'demo2025',
      totalDonations: 2500,
      loginTime: new Date().toISOString()
    }
    onLogin(demoUserData)
  }

  return (
    <div className="login-signup-container">
      <div className="login-signup-card">
        <div className="header">
          <h1>Welcome to Intern Rewards</h1>
          <p>Track your donations and unlock rewards</p>
        </div>

        <div className="form-container">
          <div className="toggle-buttons">
            <button 
              className={`toggle-btn ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
              disabled={isSubmitting}
            >
              Login
            </button>
            <button 
              className={`toggle-btn ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
              disabled={isSubmitting}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="form">
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  disabled={isSubmitting}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                disabled={isSubmitting}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                disabled={isSubmitting}
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  disabled={isSubmitting}
                  className={errors.confirmPassword ? 'error' : ''}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  {isLogin ? 'Logging in...' : 'Creating account...'}
                </>
              ) : (
                isLogin ? 'Login' : 'Sign Up'
              )}
            </button>
          </form>

          <div className="demo-section">
            <div className="divider">
              <span>or</span>
            </div>
            <button onClick={handleDemoLogin} className="demo-btn" disabled={isSubmitting}>
              Try Demo Account
            </button>
          </div>

          <div className="demo-note">
            <p>💡 Demo Mode: Any credentials will work for login/signup</p>
            <p>🔐 Session is saved in localStorage - refresh to test persistence</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup 