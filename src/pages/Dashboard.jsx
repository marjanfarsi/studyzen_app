import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  CheckSquare, 
  Calendar, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  Target,
  BookOpen,
  Users
} from 'lucide-react'
import { useTask } from '../contexts/TaskContext'
import { useNotification } from '../contexts/NotificationContext'
import TaskCard from '../components/TaskCard'
import QuickStats from '../components/QuickStats'
import ProgressChart from '../components/ProgressChart'
import UpcomingDeadlines from '../components/UpcomingDeadlines'
import StudyStreak from '../components/StudyStreak'
import ReminderPanel from '../components/ReminderPanel'

const Dashboard = () => {
  const navigate = useNavigate()
  const { getTaskStats, getUpcomingTasks, getTasksByCourse } = useTask()
  const { getRecentNotifications } = useNotification()
  
  const stats = getTaskStats()
  const upcomingTasks = getUpcomingTasks()
  const recentNotifications = getRecentNotifications(5)

  const courses = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science']
  const courseStats = courses.map(course => ({
    name: course,
    tasks: getTasksByCourse(course).length,
    completed: getTasksByCourse(course).filter(task => task.completed).length
  }))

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
            Dashboard
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Overview of your academic progress and tasks
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-sm text-secondary-500 dark:text-secondary-400">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <QuickStats stats={stats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Progress Overview</h2>
              <p className="card-description">
                Your productivity trends over the last 7 days
              </p>
            </div>
            <ProgressChart />
          </motion.div>

          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Upcoming Tasks</h2>
              <p className="card-description">
                Tasks due in the next 7 days
              </p>
            </div>
            <div className="space-y-3">
              {upcomingTasks.length > 0 ? (
                upcomingTasks.slice(0, 5).map((task, index) => (
                  <TaskCard key={task.id} task={task} compact />
                ))
              ) : (
                <div className="text-center py-8 text-secondary-500 dark:text-secondary-400">
                  <CheckSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No upcoming tasks! Great job staying on top of things.</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Course Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Course Progress</h2>
              <p className="card-description">
                Your progress across different subjects
              </p>
            </div>
            <div className="space-y-4">
              {courseStats.map((course, index) => (
                <div key={course.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                      <BookOpen className="h-4 w-4 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">
                        {course.name}
                      </p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {course.completed} of {course.tasks} tasks completed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-secondary-900 dark:text-white">
                      {course.tasks > 0 ? Math.round((course.completed / course.tasks) * 100) : 0}%
                    </div>
                    <div className="w-20 bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 mt-1">
                      <div 
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${course.tasks > 0 ? (course.completed / course.tasks) * 100 : 0}%` 
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Reminders */}
          <ReminderPanel compact />

          {/* Study Streak */}
          <StudyStreak />

          {/* Upcoming Deadlines */}
          <UpcomingDeadlines />

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Quick Actions</h2>
              <p className="card-description">
                Common tasks and shortcuts
              </p>
            </div>
            <div className="space-y-3">
              <button 
                onClick={() => navigate('/tasks')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
              >
                <Target className="h-5 w-5 text-primary-600" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  Add New Task
                </span>
              </button>
              <button 
                onClick={() => navigate('/calendar')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
              >
                <Calendar className="h-5 w-5 text-success-600" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  View Calendar
                </span>
              </button>
              <button 
                onClick={() => navigate('/analytics')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
              >
                <TrendingUp className="h-5 w-5 text-warning-600" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  View Analytics
                </span>
              </button>
              <button 
                onClick={() => navigate('/study-groups')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
              >
                <Users className="h-5 w-5 text-secondary-600" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  Study Groups
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
