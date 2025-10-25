import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Clock, 
  Target, 
  BookOpen,
  TrendingUp,
  Users,
  Bell,
  Settings
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useTask } from '../contexts/TaskContext'
import { useNotification } from '../contexts/NotificationContext'
import TaskCard from '../components/TaskCard'
import QuickStats from '../components/QuickStats'
import RecentActivity from '../components/RecentActivity'

const Home = () => {
  const { userProfile } = useAuth()
  const { getTaskStats, getUpcomingTasks } = useTask()
  const { getRecentNotifications } = useNotification()
  
  const stats = getTaskStats()
  const upcomingTasks = getUpcomingTasks()
  const recentNotifications = getRecentNotifications(3)

  const quickActions = [
    {
      name: 'Add Task',
      description: 'Create a new task or assignment',
      href: '/tasks?action=add',
      icon: CheckSquare,
      color: 'bg-primary-500',
      hoverColor: 'hover:bg-primary-600'
    },
    {
      name: 'View Calendar',
      description: 'Check your schedule and deadlines',
      href: '/calendar',
      icon: Calendar,
      color: 'bg-success-500',
      hoverColor: 'hover:bg-success-600'
    },
    {
      name: 'Analytics',
      description: 'View your productivity insights',
      href: '/analytics',
      icon: BarChart3,
      color: 'bg-warning-500',
      hoverColor: 'hover:bg-warning-600'
    },
    {
      name: 'Time Tracker',
      description: 'Track your study time',
      href: '/timer',
      icon: Clock,
      color: 'bg-secondary-500',
      hoverColor: 'hover:bg-secondary-600'
    }
  ]

  const features = [
    {
      name: 'Smart Scheduling',
      description: 'AI-powered task scheduling based on your workload and preferences',
      icon: Target,
      color: 'text-primary-600'
    },
    {
      name: 'Course Management',
      description: 'Organize tasks by course and track progress across subjects',
      icon: BookOpen,
      color: 'text-success-600'
    },
    {
      name: 'Progress Tracking',
      description: 'Visual dashboards and analytics to monitor your productivity',
      icon: TrendingUp,
      color: 'text-warning-600'
    },
    {
      name: 'Collaboration',
      description: 'Study groups and peer collaboration features',
      icon: Users,
      color: 'text-secondary-600'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {userProfile?.displayName || 'Student'}! 👋
            </h1>
            <p className="text-primary-100">
              Ready to tackle your tasks and stay organized?
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <Target className="h-10 w-10 text-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <QuickStats stats={stats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Tasks and Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Upcoming Tasks</h2>
              <p className="card-description">
                Your tasks due in the next 7 days
              </p>
            </div>
            <div className="space-y-3">
              {upcomingTasks.length > 0 ? (
                upcomingTasks.slice(0, 5).map((task, index) => (
                  <TaskCard key={task.id} task={task} compact />
                ))
              ) : (
                <div className="text-center py-8 text-secondary-500">
                  <CheckSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No upcoming tasks! Great job staying on top of things.</p>
                </div>
              )}
            </div>
            {upcomingTasks.length > 5 && (
              <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700">
                <Link
                  to="/tasks"
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  View all tasks →
                </Link>
              </div>
            )}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Quick Actions</h2>
              <p className="card-description">
                Common tasks and shortcuts
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={action.name}
                  to={action.href}
                  className="group p-4 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${action.color} ${action.hoverColor} transition-colors duration-200`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-secondary-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-300">
                        {action.name}
                      </h3>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Recent Activity and Features */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <RecentActivity notifications={recentNotifications} />

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="card-title">Features</h2>
              <p className="card-description">
                What makes Student Chaos Manager special
              </p>
            </div>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={feature.name} className="flex items-start space-x-3">
                  <feature.icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${feature.color}`} />
                  <div>
                    <h3 className="font-medium text-secondary-900 dark:text-white">
                      {feature.name}
                    </h3>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Home
