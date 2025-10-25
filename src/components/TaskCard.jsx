import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, Flag, Trash2, Edit, CheckCircle, Circle } from 'lucide-react'
import { useTask } from '../contexts/TaskContext'
import { formatTimeRemaining } from '../utils/aiReminders'

const TaskCard = ({ task, compact = false, onEdit }) => {
  const navigate = useNavigate()
  const { toggleTaskCompletion, deleteTask } = useTask()

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-danger-600 bg-danger-100 dark:bg-danger-900/20'
      case 'medium':
        return 'text-warning-600 bg-warning-100 dark:bg-warning-900/20'
      case 'low':
        return 'text-success-600 bg-success-100 dark:bg-success-900/20'
      default:
        return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-700'
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed

  const handleCardClick = (e) => {
    // Don't navigate if clicking on interactive elements
    if (e.target.closest('button')) {
      return;
    }
    navigate(`/tasks/${task.id}`);
  };

  return (
    <motion.div
      layout
      onClick={handleCardClick}
      className={`card cursor-pointer hover:shadow-lg transition-shadow ${task.completed ? 'opacity-60' : ''} ${
        isOverdue ? 'border-l-4 border-l-danger-500' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => toggleTaskCompletion(task.id)}
          className="mt-1 flex-shrink-0"
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? (
            <CheckCircle className="h-6 w-6 text-success-600" />
          ) : (
            <Circle className="h-6 w-6 text-secondary-400 hover:text-primary-600 transition-colors duration-200" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3
              className={`font-medium text-secondary-900 dark:text-white ${
                task.completed ? 'line-through' : ''
              }`}
            >
              {task.title}
            </h3>
            {!compact && (
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => onEdit?.(task)}
                  className="p-1 rounded hover:bg-secondary-100 dark:hover:bg-secondary-700 text-secondary-600 dark:text-secondary-400"
                  aria-label="Edit task"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1 rounded hover:bg-danger-100 dark:hover:bg-danger-900/20 text-danger-600"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {task.description && !compact && (
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3">
              {task.description}
            </p>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {task.course && (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300">
                {task.course}
              </span>
            )}

            {task.priority && (
              <span className={`inline-flex items-center px-2 py-1 rounded-md ${getPriorityColor(task.priority)}`}>
                <Flag className="h-3 w-3 mr-1" />
                {task.priority}
              </span>
            )}

            {task.dueDate && (
              <span className={`inline-flex items-center ${isOverdue ? 'text-danger-600 font-medium' : 'text-secondary-600 dark:text-secondary-400'}`}>
                <Calendar className="h-3 w-3 mr-1" />
                {isOverdue ? 'Overdue' : formatTimeRemaining(task.dueDate)}
              </span>
            )}

            {task.estimatedTime && (
              <span className="inline-flex items-center text-secondary-600 dark:text-secondary-400">
                <Clock className="h-3 w-3 mr-1" />
                {task.estimatedTime}h
              </span>
            )}
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && !compact && (
            <div className="flex flex-wrap gap-2 mt-3">
              {task.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs px-2 py-1 rounded-full bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default TaskCard