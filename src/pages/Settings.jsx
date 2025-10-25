import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Bell, 
  Palette, 
  Shield, 
  Database, 
  Download,
  Upload,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

const Settings = () => {
  const { userProfile, updateProfile } = useAuth()
  const { theme, setLightTheme, setDarkTheme, setSystemTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const [profileData, setProfileData] = useState({
    displayName: userProfile?.displayName || '',
    email: userProfile?.email || '',
    role: userProfile?.role || 'student',
    semester: userProfile?.semester || '',
    courses: userProfile?.courses || []
  })

  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    reminders: true,
    deadlines: true,
    frequency: 'daily'
  })

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'private',
    dataSharing: false,
    analytics: true
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'data', label: 'Data', icon: Database }
  ]

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await updateProfile(profileData)
    } catch (error) {
      console.error('Error updating profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNotificationUpdate = (setting, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  const handlePrivacyUpdate = (setting, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Settings
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Manage your account preferences and settings
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="card">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                      : 'text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-700 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Profile Information</h2>
                <p className="card-description">
                  Update your personal information and preferences
                </p>
              </div>
              
              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label htmlFor="displayName" className="form-label">
                      Display Name
                    </label>
                    <input
                      id="displayName"
                      type="text"
                      className="form-input"
                      value={profileData.displayName}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        displayName: e.target.value
                      }))}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="form-input"
                      value={profileData.email}
                      disabled
                    />
                    <p className="text-xs text-secondary-500 mt-1">
                      Email cannot be changed
                    </p>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="role" className="form-label">
                      Role
                    </label>
                    <select
                      id="role"
                      className="form-select"
                      value={profileData.role}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        role: e.target.value
                      }))}
                    >
                      <option value="student">Student</option>
                      <option value="tutor">Tutor</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="semester" className="form-label">
                      Semester
                    </label>
                    <input
                      id="semester"
                      type="text"
                      className="form-input"
                      placeholder="e.g., Fall 2024"
                      value={profileData.semester}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        semester: e.target.value
                      }))}
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setProfileData({
                      displayName: userProfile?.displayName || '',
                      email: userProfile?.email || '',
                      role: userProfile?.role || 'student',
                      semester: userProfile?.semester || '',
                      courses: userProfile?.courses || []
                    })}
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Notification Preferences</h2>
                <p className="card-description">
                  Choose how you want to be notified about tasks and deadlines
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Email Notifications
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Receive notifications via email
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={notificationSettings.email}
                        onChange={(e) => handleNotificationUpdate('email', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Push Notifications
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Receive push notifications in your browser
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={notificationSettings.push}
                        onChange={(e) => handleNotificationUpdate('push', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Deadline Reminders
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Get reminded about upcoming deadlines
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={notificationSettings.deadlines}
                        onChange={(e) => handleNotificationUpdate('deadlines', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Reminder Frequency</label>
                  <select
                    className="form-select"
                    value={notificationSettings.frequency}
                    onChange={(e) => handleNotificationUpdate('frequency', e.target.value)}
                  >
                    <option value="immediate">Immediate</option>
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Appearance</h2>
                <p className="card-description">
                  Customize the look and feel of your application
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="form-group">
                  <label className="form-label">Theme</label>
                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={setLightTheme}
                      className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                        theme === 'light'
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600'
                      }`}
                    >
                      <div className="w-full h-16 bg-white rounded border mb-2"></div>
                      <p className="text-sm font-medium">Light</p>
                    </button>
                    
                    <button
                      onClick={setDarkTheme}
                      className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                        theme === 'dark'
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600'
                      }`}
                    >
                      <div className="w-full h-16 bg-secondary-800 rounded border mb-2"></div>
                      <p className="text-sm font-medium">Dark</p>
                    </button>
                    
                    <button
                      onClick={setSystemTheme}
                      className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                        theme === 'system'
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600'
                      }`}
                    >
                      <div className="w-full h-16 bg-gradient-to-r from-white to-secondary-800 rounded border mb-2"></div>
                      <p className="text-sm font-medium">System</p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Privacy & Security</h2>
                <p className="card-description">
                  Control your privacy settings and data sharing preferences
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Profile Visibility
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Control who can see your profile information
                      </p>
                    </div>
                    <select
                      className="form-select w-32"
                      value={privacySettings.profileVisibility}
                      onChange={(e) => handlePrivacyUpdate('profileVisibility', e.target.value)}
                    >
                      <option value="public">Public</option>
                      <option value="private">Private</option>
                      <option value="friends">Friends Only</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Data Sharing
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Allow sharing of anonymous usage data for improvements
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={privacySettings.dataSharing}
                        onChange={(e) => handlePrivacyUpdate('dataSharing', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-secondary-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Data Settings */}
          {activeTab === 'data' && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Data Management</h2>
                <p className="card-description">
                  Export, import, or manage your data
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center space-x-3 p-4 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200">
                    <Download className="h-5 w-5 text-primary-600" />
                    <div className="text-left">
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Export Data
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Download your data as JSON
                      </p>
                    </div>
                  </button>
                  
                  <button className="flex items-center space-x-3 p-4 border border-secondary-200 dark:border-secondary-700 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200">
                    <Upload className="h-5 w-5 text-success-600" />
                    <div className="text-left">
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Import Data
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        Upload data from JSON file
                      </p>
                    </div>
                  </button>
                </div>
                
                <div className="p-4 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-700 rounded-lg">
                  <h3 className="font-medium text-danger-800 dark:text-danger-200 mb-2">
                    Danger Zone
                  </h3>
                  <p className="text-sm text-danger-700 dark:text-danger-300 mb-4">
                    These actions are irreversible. Please be careful.
                  </p>
                  <button className="btn-danger">
                    Delete All Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Settings
