import React from 'react'
import { motion } from 'framer-motion'
import { Flame, Target } from 'lucide-react'

const StudyStreak = () => {
  // Mock data
  const streak = 5
  const goal = 7

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="card bg-gradient-to-br from-warning-50 to-danger-50 dark:from-warning-900/20 dark:to-danger-900/20"
    >
      <div className="card-header">
        <h2 className="card-title flex items-center space-x-2">
          <Flame className="h-5 w-5 text-warning-600" />
          <span>Study Streak</span>
        </h2>
        <p className="card-description">
          Keep the momentum going!
        </p>
      </div>

      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-warning-100 dark:bg-warning-900/40 mb-4">
          <span className="text-3xl font-bold text-warning-600">
            {streak}
          </span>
        </div>
        <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
          Days in a row
        </p>

        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-secondary-600 dark:text-secondary-400">
            Goal: {goal} days
          </span>
          <span className="font-medium text-secondary-900 dark:text-white">
            {Math.round((streak / goal) * 100)}%
          </span>
        </div>
        <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
          <div
            className="bg-warning-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(streak / goal) * 100}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default StudyStreak