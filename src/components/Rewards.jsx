import Navbar from './Navbar'
import './Rewards.css'

const Rewards = ({ userData, onLogout, onNavigation }) => {
  const rewards = [
    {
      id: 1,
      name: "Coffee with CEO",
      description: "Get a 30-minute coffee chat with the CEO",
      requiredDonations: 1000,
      unlocked: userData.totalDonations >= 1000,
      icon: "☕",
      category: "Networking"
    },
    {
      id: 2,
      name: "Lunch & Learn Session",
      description: "Host a lunch & learn session for the team",
      requiredDonations: 2500,
      unlocked: userData.totalDonations >= 2500,
      icon: "🍕",
      category: "Leadership"
    },
    {
      id: 3,
      name: "Conference Attendance",
      description: "Attend a tech conference of your choice",
      requiredDonations: 5000,
      unlocked: userData.totalDonations >= 5000,
      icon: "🎤",
      category: "Learning"
    },
    {
      id: 4,
      name: "Mentorship Program",
      description: "Get paired with a senior mentor for 3 months",
      requiredDonations: 7500,
      unlocked: userData.totalDonations >= 7500,
      icon: "👨‍🏫",
      category: "Development"
    },
    {
      id: 5,
      name: "Project Lead Opportunity",
      description: "Lead a small project or feature development",
      requiredDonations: 10000,
      unlocked: userData.totalDonations >= 10000,
      icon: "🚀",
      category: "Leadership"
    },
    {
      id: 6,
      name: "Company Swag Package",
      description: "Exclusive company merchandise and goodies",
      requiredDonations: 500,
      unlocked: userData.totalDonations >= 500,
      icon: "🎁",
      category: "Perks"
    },
    {
      id: 7,
      name: "Flexible Work Hours",
      description: "Choose your preferred work schedule",
      requiredDonations: 3000,
      unlocked: userData.totalDonations >= 3000,
      icon: "⏰",
      category: "Work-Life"
    },
    {
      id: 8,
      name: "Remote Work Day",
      description: "Work from anywhere for a day",
      requiredDonations: 1500,
      unlocked: userData.totalDonations >= 1500,
      icon: "🏠",
      category: "Work-Life"
    }
  ]

  const categories = [...new Set(rewards.map(reward => reward.category))]
  const unlockedRewards = rewards.filter(reward => reward.unlocked)
  const lockedRewards = rewards.filter(reward => !reward.unlocked)

  return (
    <div className="rewards-container">
      <Navbar 
        userData={userData} 
        onLogout={onLogout} 
        currentPage="rewards"
        onNavigation={onNavigation}
      />
      
      <div className="rewards-content">
        <div className="rewards-header">
          <h1>Rewards & Unlockables</h1>
          <p>Unlock exclusive rewards as you reach donation milestones</p>
        </div>

        <div className="rewards-stats">
          <div className="rewards-stat-item">
            <span className="stat-number">{unlockedRewards.length}</span>
            <span className="stat-label">Unlocked</span>
          </div>
          <div className="rewards-stat-item">
            <span className="stat-number">{lockedRewards.length}</span>
            <span className="stat-label">Available</span>
          </div>
          <div className="rewards-stat-item">
            <span className="stat-number">${userData.totalDonations.toLocaleString()}</span>
            <span className="stat-label">Total Raised</span>
          </div>
        </div>

        <div className="rewards-sections">
          {/* Unlocked Rewards */}
          <div className="rewards-section">
            <h2>✅ Unlocked Rewards ({unlockedRewards.length})</h2>
            <div className="rewards-grid">
              {unlockedRewards.map((reward) => (
                <div key={reward.id} className="reward-card unlocked">
                  <div className="reward-header">
                    <div className="reward-icon">{reward.icon}</div>
                    <div className="reward-category">{reward.category}</div>
                  </div>
                  <div className="reward-content">
                    <h3>{reward.name}</h3>
                    <p>{reward.description}</p>
                    <div className="reward-status">
                      <span className="status unlocked">✅ Unlocked</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Rewards */}
          <div className="rewards-section">
            <h2>🔒 Available Rewards ({lockedRewards.length})</h2>
            <div className="rewards-grid">
              {lockedRewards.map((reward) => (
                <div key={reward.id} className="reward-card locked">
                  <div className="reward-header">
                    <div className="reward-icon">{reward.icon}</div>
                    <div className="reward-category">{reward.category}</div>
                  </div>
                  <div className="reward-content">
                    <h3>{reward.name}</h3>
                    <p>{reward.description}</p>
                    <div className="reward-status">
                      <span className="status locked">
                        🔒 Requires ${reward.requiredDonations.toLocaleString()}
                      </span>
                      <div className="progress-mini">
                        <div 
                          className="progress-fill-mini" 
                          style={{ 
                            width: `${Math.min((userData.totalDonations / reward.requiredDonations) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rewards-categories">
          <h3>Reward Categories</h3>
          <div className="category-tags">
            {categories.map((category) => (
              <span key={category} className="category-tag">
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rewards 