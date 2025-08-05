import { useState } from 'react'
import Navbar from './Navbar'
import './Dashboard.css'

const Dashboard = ({ userData, onLogout, onNavigation }) => {
  const [copySuccess, setCopySuccess] = useState(false)

  const rewards = [
    {
      id: 1,
      name: "Coffee with CEO",
      description: "Get a 30-minute coffee chat with the CEO",
      requiredDonations: 1000,
      unlocked: userData.totalDonations >= 1000,
      icon: "☕"
    },
    {
      id: 2,
      name: "Lunch & Learn Session",
      description: "Host a lunch & learn session for the team",
      requiredDonations: 2500,
      unlocked: userData.totalDonations >= 2500,
      icon: "🍕"
    },
    {
      id: 3,
      name: "Conference Attendance",
      description: "Attend a tech conference of your choice",
      requiredDonations: 5000,
      unlocked: userData.totalDonations >= 5000,
      icon: "🎤"
    },
    {
      id: 4,
      name: "Mentorship Program",
      description: "Get paired with a senior mentor for 3 months",
      requiredDonations: 7500,
      unlocked: userData.totalDonations >= 7500,
      icon: "👨‍🏫"
    },
    {
      id: 5,
      name: "Project Lead Opportunity",
      description: "Lead a small project or feature development",
      requiredDonations: 10000,
      unlocked: userData.totalDonations >= 10000,
      icon: "🚀"
    }
  ]

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(userData.referralCode)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = userData.referralCode
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    }
  }

  const formatLoginTime = (loginTime) => {
    if (!loginTime) return 'Unknown'
    const date = new Date(loginTime)
    return date.toLocaleString()
  }

  const unlockedRewards = rewards.filter(reward => reward.unlocked).length
  const totalRewards = rewards.length

  return (
    <div className="dashboard-container">
      <Navbar 
        userData={userData} 
        onLogout={onLogout} 
        currentPage="dashboard"
        onNavigation={onNavigation}
      />

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <h3>Intern Name</h3>
              <p>{userData.name}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎫</div>
            <div className="stat-info">
              <h3>Referral Code</h3>
              <div className="referral-code">
                <span>{userData.referralCode}</span>
                <button 
                  onClick={copyReferralCode} 
                  className={`copy-btn ${copySuccess ? 'success' : ''}`}
                  title="Copy to clipboard"
                >
                  {copySuccess ? '✅' : '📋'}
                </button>
              </div>
              {copySuccess && <small className="copy-feedback">Copied!</small>}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Total Donations</h3>
              <p className="donation-amount">${userData.totalDonations.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-info">
              <h3>Rewards Progress</h3>
              <p>{unlockedRewards}/{totalRewards} unlocked</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(unlockedRewards / totalRewards) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="rewards-section">
          <h2>Rewards & Unlockables</h2>
          <p className="section-description">
            Unlock exclusive rewards as you reach donation milestones
          </p>
          
          <div className="rewards-grid">
            {rewards.map((reward) => (
              <div 
                key={reward.id} 
                className={`reward-card ${reward.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="reward-icon">{reward.icon}</div>
                <div className="reward-content">
                  <h3>{reward.name}</h3>
                  <p>{reward.description}</p>
                  <div className="reward-status">
                    {reward.unlocked ? (
                      <span className="status unlocked">✅ Unlocked</span>
                    ) : (
                      <span className="status locked">
                        🔒 Requires ${reward.requiredDonations.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="demo-info">
          <h3>Demo Information</h3>
          <ul>
            <li>✅ Session persistence: Your login is saved in localStorage</li>
            <li>🔄 Refresh the page to test session persistence</li>
            <li>📊 Donation amount is randomized for demo purposes</li>
            <li>🎫 Referral code is generated from your name + "2025"</li>
            <li>🏆 Rewards unlock based on donation thresholds</li>
            <li>📋 Copy referral code with one click</li>
            <li>🧭 Global navigation: Try clicking Profile in the navbar</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard 