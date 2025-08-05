import Navbar from './Navbar'
import './Profile.css'

const Profile = ({ userData, onLogout, onNavigation }) => {
  return (
    <div className="profile-container">
      <Navbar 
        userData={userData} 
        onLogout={onLogout} 
        currentPage="profile"
        onNavigation={onNavigation}
      />
      
      <div className="profile-content">
        <div className="profile-header">
          <h1>Profile</h1>
          <p>Manage your account information and preferences</p>
        </div>

        <div className="profile-grid">
          <div className="profile-card">
            <h3>Personal Information</h3>
            <div className="info-item">
              <label>Name:</label>
              <span>{userData.name}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{userData.email}</span>
            </div>
            <div className="info-item">
              <label>Referral Code:</label>
              <span className="referral-code">{userData.referralCode}</span>
            </div>
            <div className="info-item">
              <label>Member Since:</label>
              <span>{new Date(userData.loginTime).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="profile-card">
            <h3>Donation Statistics</h3>
            <div className="stat-item">
              <label>Total Donations:</label>
              <span className="amount">${userData.totalDonations.toLocaleString()}</span>
            </div>
            <div className="stat-item">
              <label>Donation Rank:</label>
              <span className="rank">Top 25%</span>
            </div>
            <div className="stat-item">
              <label>Next Milestone:</label>
              <span className="milestone">$5,000 - Conference Attendance</span>
            </div>
          </div>

          <div className="profile-card">
            <h3>Account Settings</h3>
            <button className="setting-btn">Edit Profile</button>
            <button className="setting-btn">Change Password</button>
            <button className="setting-btn">Notification Preferences</button>
            <button className="setting-btn danger">Delete Account</button>
          </div>

          <div className="profile-card">
            <h3>Recent Activity</h3>
            <div className="activity-item">
              <span className="activity-icon">💰</span>
              <div className="activity-details">
                <strong>Donation Made</strong>
                <small>2 days ago</small>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-icon">🏆</span>
              <div className="activity-details">
                <strong>Reward Unlocked</strong>
                <small>1 week ago</small>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-icon">👥</span>
              <div className="activity-details">
                <strong>Referral Used</strong>
                <small>2 weeks ago</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile 