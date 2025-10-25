import React from 'react'
import { motion } from 'framer-motion'
import { Bell, CheckCircle, AlertTriangle, Info, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const RecentActivity = ({ notifications = [] }) => {
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'deadline':
        return <AlertTriangle className="h-4 w-4 text-danger-500" />
      case 'reminder':
        return <Clock className="h-4 w-4 text-warning-500" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-success-500" />
      default:
        return <Info className="h-4 w-4 text-primary-500" />
    }
  }

  const formatTimeAgo = (timestamp) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
    } catch (error) {
      return 'Recently'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card"
    >
      <div className="card-header">
        <h2 className="card-title">Recent Activity</h2>
        <p className="card-description">
          Latest notifications and updates
        </p>
      </div>

      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-start space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                !notification.read 
                  ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700' 
                  : 'hover:bg-secondary-50 dark:hover:bg-secondary-700'
              }`}
            >
              <div className="flex-shrink-0 mt-1">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-secondary-900 dark:text-white">
                  {notification.title}
                </p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">
                  {notification.message}
                </p>
                <p className="text-xs text-secondary-500 dark:text-secondary-500 mt-1">
                  {formatTimeAgo(notification.createdAt)}
                </p>
              </div>
              {!notification.read && (
                <div className="flex-shrink-0">
                  <div className="h-2 w-2 bg-primary-600 rounded-full" />
                </div>
              )}
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-secondary-500 dark:text-secondary-400">
            <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">No recent activity</p>
            <p className="text-xs mt-1">Your notifications will appear here</p>
          </div>
        )}
      </div>

      {notifications.length > 0 && (
        <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700">
          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
            View all activity →
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default RecentActivity
