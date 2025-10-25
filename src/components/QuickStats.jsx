import React from 'react'
import { motion } from 'framer-motion'
import { CheckSquare, Clock, TrendingUp, AlertTriangle } from 'lucide-react'

const QuickStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: CheckSquare,
      color: 'primary',
      bgColor: 'bg-primary-100 dark:bg-primary-900/20',
      textColor: 'text-primary-600'
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckSquare,
      color: 'success',
      bgColor: 'bg-success-100 dark:bg-success-900/20',
      textColor: 'text-success-600'
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'warning',
      bgColor: 'bg-warning-100 dark:bg-warning-900/20',
      textColor: 'text-warning-600'
    },
    {
      label: 'Overdue',
      value: stats.overdue,
      icon: AlertTriangle,
      color: 'danger',
      bgColor: 'bg-danger-100 dark:bg-danger-900/20',
      textColor: 'text-danger-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-1">
                {item.label}
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {item.value}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${item.bgColor}`}>
              <item.icon className={`h-6 w-6 ${item.textColor}`} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default QuickStats