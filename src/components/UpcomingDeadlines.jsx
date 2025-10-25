import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import { useTask } from '../contexts/TaskContext'
import { formatTimeRemaining } from '../utils/aiReminders'

const UpcomingDeadlines = () => {
  const { getUpcomingTasks } = useTask()
  const navigate = useNavigate()
  const upcomingTasks = getUpcomingTasks().slice(0, 5)

  const handleTaskClick = (taskId) => {
    navigate(`/tasks/${taskId}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="card"
    >
      <div className="card-header">
        <h2 className="card-title flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-primary-600" />
          <span>Upcoming Deadlines</span>
        </h2>
        <p className="card-description">
          Tasks due in the next 7 days
        </p>
      </div>

      <div className="space-y-3">
        {upcomingTasks.length === 0 ? (
          <div className="text-center py-6 text-secondary-500 dark:text-secondary-400">
            <Calendar className="h-10 w-10 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No upcoming deadlines</p>
          </div>
        ) : (
          upcomingTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task.id)}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary-50 dark:bg-secondary-700/50 cursor-pointer hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors duration-200"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-secondary-900 dark:text-white truncate">
                  {task.title}
                </p>
                {task.course && (
                  <p className="text-xs text-secondary-600 dark:text-secondary-400">
                    {task.course}
                  </p>
                )}
              </div>
              <div className="flex items-center text-sm text-secondary-600 dark:text-secondary-400 ml-3">
                <Clock className="h-3 w-3 mr-1" />
                {formatTimeRemaining(task.dueDate)}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  )
}

export default UpcomingDeadlines