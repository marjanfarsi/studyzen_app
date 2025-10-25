import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  PlayCircle,
  RefreshCw,
  X 
} from 'lucide-react'
import { useTask } from '../contexts/TaskContext'
import { getAllReminders, getReminderStats, formatTimeRemaining } from '../utils/aiReminders'

const ReminderPanel = ({ compact = false }) => {
  const { tasks } = useTask()
  const [reminders, setReminders] = useState([])
  const [stats, setStats] = useState({})
  const [dismissedReminders, setDismissedReminders] = useState(new Set())

  // Dummy reminders for demo purposes
  const dummyReminders = [
    {
      id: 'dummy-urgent-1',
      taskId: 'demo-1',
      type: 'urgent',
      message: "'Machine Learning Assignment' is due very soon! Focus time - you can do this!",
      timestamp: new Date().toISOString(),
      dueDate: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 8 hours from now
      priority: 'high'
    },
    {
      id: 'dummy-start-1',
      taskId: 'demo-2',
      type: 'start',
      message: "Time to get started on 'Database Design Project'! Breaking it down into smaller steps will make it manageable.",
      timestamp: new Date().toISOString(),
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
      priority: 'medium'
    },
    {
      id: 'dummy-midpoint-1',
      taskId: 'demo-3',
      type: 'midpoint',
      message: "Check-in time for 'Research Paper'! Make sure you're on track with your timeline.",
      timestamp: new Date().toISOString(),
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
      priority: 'medium'
    },
    {
      id: 'dummy-crosscheck-1',
      taskId: 'demo-4',
      type: 'crossCheck',
      message: "Before submitting 'Web Development Lab', take time to review and cross-check your work.",
      timestamp: new Date().toISOString(),
      dueDate: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
      priority: 'medium'
    }
  ]

  // Generate reminders whenever tasks change
  useEffect(() => {
    const activeReminders = getAllReminders(tasks)
    const filteredReminders = activeReminders.filter(
      reminder => !dismissedReminders.has(reminder.id)
    )
    
    // If no real reminders, use dummy reminders for demo
    const finalReminders = filteredReminders.length > 0 ? filteredReminders : dummyReminders.filter(
      reminder => !dismissedReminders.has(reminder.id)
    )
    
    setReminders(finalReminders)
    setStats(getReminderStats(finalReminders))
  }, [tasks, dismissedReminders])

  const handleDismiss = (reminderId) => {
    setDismissedReminders(prev => new Set([...prev, reminderId]))
  }

  const handleRefresh = () => {
    setDismissedReminders(new Set())
  }

  const getReminderIcon = (type) => {
    switch (type) {
      case 'urgent':
        return <AlertCircle className="h-5 w-5 text-danger-500" />
      case 'start':
        return <PlayCircle className="h-5 w-5 text-success-500" />
      case 'midpoint':
        return <Clock className="h-5 w-5 text-warning-500" />
      case 'crossCheck':
        return <CheckCircle className="h-5 w-5 text-primary-500" />
      default:
        return <Bell className="h-5 w-5 text-secondary-500" />
    }
  }

  const getReminderColor = (type) => {
    switch (type) {
      case 'urgent':
        return 'border-danger-200 bg-danger-50 dark:border-danger-700 dark:bg-danger-900/20'
      case 'start':
        return 'border-success-200 bg-success-50 dark:border-success-700 dark:bg-success-900/20'
      case 'midpoint':
        return 'border-warning-200 bg-warning-50 dark:border-warning-700 dark:bg-warning-900/20'
      case 'crossCheck':
        return 'border-primary-200 bg-primary-50 dark:border-primary-700 dark:bg-primary-900/20'
      default:
        return 'border-secondary-200 bg-secondary-50 dark:border-secondary-700 dark:bg-secondary-800'
    }
  }

  const getReminderTypeLabel = (type) => {
    switch (type) {
      case 'urgent':
        return 'Urgent'
      case 'start':
        return 'Time to Start'
      case 'midpoint':
        return 'Progress Check'
      case 'crossCheck':
        return 'Cross-Check'
      default:
        return 'Reminder'
    }
  }

  if (compact) {
    return (
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <div>
            <h2 className="card-title flex items-center space-x-2">
              <Bell className="h-5 w-5 text-primary-600" />
              <span>AI Reminders</span>
            </h2>
            <p className="card-description">
              Smart task notifications
            </p>
          </div>
          {dismissedReminders.size > 0 && (
            <button
              onClick={handleRefresh}
              className="btn-ghost btn text-xs"
              title="Show dismissed reminders"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="space-y-2">
          {reminders.length === 0 ? (
            <div className="text-center py-6 text-secondary-500 dark:text-secondary-400">
              <Bell className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No active reminders</p>
              <p className="text-xs mt-1">You're all caught up!</p>
            </div>
          ) : (
            <AnimatePresence>
              {reminders.slice(0, 5).map((reminder) => (
                <motion.div
                  key={reminder.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`p-3 rounded-lg border ${getReminderColor(reminder.type)} transition-all duration-200`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start space-x-2 flex-1">
                      {getReminderIcon(reminder.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wide text-secondary-600 dark:text-secondary-400">
                            {getReminderTypeLabel(reminder.type)}
                          </span>
                          <span className="text-xs text-secondary-500 dark:text-secondary-400">
                            {formatTimeRemaining(reminder.dueDate)}
                          </span>
                        </div>
                        <p className="text-sm text-secondary-900 dark:text-white">
                          {reminder.message}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDismiss(reminder.id)}
                      className="p-1 rounded hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-colors duration-200"
                      aria-label="Dismiss reminder"
                    >
                      <X className="h-4 w-4 text-secondary-400" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
          
          {reminders.length > 5 && (
            <div className="text-center py-2">
              <p className="text-xs text-secondary-500 dark:text-secondary-400">
                + {reminders.length - 5} more reminders
              </p>
            </div>
          )}
        </div>

        {stats.total > 0 && (
          <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <div className="text-xs font-medium text-danger-600 dark:text-danger-400">
                  {stats.urgent}
                </div>
                <div className="text-xs text-secondary-500 dark:text-secondary-400">
                  Urgent
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-success-600 dark:text-success-400">
                  {stats.start}
                </div>
                <div className="text-xs text-secondary-500 dark:text-secondary-400">
                  Start
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-warning-600 dark:text-warning-400">
                  {stats.midpoint}
                </div>
                <div className="text-xs text-secondary-500 dark:text-secondary-400">
                  Check
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-primary-600 dark:text-primary-400">
                  {stats.crossCheck}
                </div>
                <div className="text-xs text-secondary-500 dark:text-secondary-400">
                  Review
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Full version (not compact)
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
            <Bell className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              AI-Generated Reminders
            </h2>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              {stats.total} active reminder{stats.total !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        {dismissedReminders.size > 0 && (
          <button
            onClick={handleRefresh}
            className="btn-secondary"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Show All
          </button>
        )}
      </div>

      <div className="space-y-3">
        {reminders.length === 0 ? (
          <div className="card text-center py-12">
            <Bell className="h-16 w-16 mx-auto mb-4 text-secondary-300 dark:text-secondary-700" />
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
              All Clear!
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400">
              No active reminders at the moment. Keep up the great work!
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {reminders.map((reminder) => (
              <motion.div
                key={reminder.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`card ${getReminderColor(reminder.type)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="mt-1">
                      {getReminderIcon(reminder.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold uppercase tracking-wide text-secondary-700 dark:text-secondary-300">
                          {getReminderTypeLabel(reminder.type)}
                        </span>
                        <span className="text-sm text-secondary-500 dark:text-secondary-400">
                          Due in {formatTimeRemaining(reminder.dueDate)}
                        </span>
                      </div>
                      <p className="text-secondary-900 dark:text-white mb-2">
                        {reminder.message}
                      </p>
                      <div className="text-xs text-secondary-500 dark:text-secondary-400">
                        {new Date(reminder.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDismiss(reminder.id)}
                    className="p-2 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-colors duration-200"
                    aria-label="Dismiss reminder"
                  >
                    <X className="h-5 w-5 text-secondary-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}

export default ReminderPanel