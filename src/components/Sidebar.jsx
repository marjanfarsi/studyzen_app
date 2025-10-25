import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Settings,
  BookOpen,
  Clock,
  Target,
  Users
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useTask } from '../contexts/TaskContext'

const Sidebar = ({ isOpen, onToggle }) => {
  const location = useLocation()
  const { userProfile } = useAuth()
  const { getTaskStats } = useTask()
  const stats = getTaskStats()

  const navigation = [
    { name: 'Home', href: '/', icon: Home, exact: true },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare, badge: stats.pending },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const quickActions = [
    { name: 'Quick Add Task', href: '/tasks?action=add', icon: Target },
    { name: 'Study Groups', href: '/groups', icon: Users },
    { name: 'Time Tracker', href: '/timer', icon: Clock },
    { name: 'Course Materials', href: '/materials', icon: BookOpen },
  ]

  return (
    <>
      {/* Desktop sidebar */}
      <motion.div
        initial={false}
        animate={{ width: isOpen ? 256 : 64 }}
        className="hidden lg:fixed lg:inset-y-0 lg:flex lg:flex-col lg:bg-white dark:lg:bg-secondary-800 lg:border-r lg:border-secondary-200 dark:lg:border-secondary-700 lg:z-30"
      >
        {/* Logo/Brand */}
        <div className="flex items-center h-16 px-4 border-b border-secondary-200 dark:border-secondary-700">
          <motion.div
            initial={false}
            animate={{ opacity: isOpen ? 1 : 0 }}
            className="flex items-center space-x-3"
          >
            <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SC</span>
            </div>
            <span className="font-semibold text-secondary-900 dark:text-white">
              Student Chaos
            </span>
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto scrollbar-thin">
          {/* Main navigation */}
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = item.exact 
                ? location.pathname === item.href
                : location.pathname.startsWith(item.href)
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => 
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                        : 'text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-700 dark:hover:text-white'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <motion.span
                    initial={false}
                    animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -10 }}
                    className="ml-3 truncate"
                  >
                    {item.name}
                  </motion.span>
                  {item.badge && item.badge > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto bg-danger-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </NavLink>
              )
            })}
          </div>

          {/* Quick Actions */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8"
            >
              <h3 className="px-3 text-xs font-semibold text-secondary-500 uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="space-y-1">
                {quickActions.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="group flex items-center px-3 py-2 text-sm font-medium text-secondary-600 rounded-lg hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-700 dark:hover:text-white transition-colors duration-200"
                  >
                    <item.icon className="h-4 w-4 flex-shrink-0" />
                    <span className="ml-3 truncate">{item.name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}

          {/* User info */}
          {isOpen && userProfile && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {userProfile.displayName?.charAt(0) || userProfile.email?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                    {userProfile.displayName || 'Student'}
                  </p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400 truncate">
                    {userProfile.role || 'student'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </nav>
      </motion.div>

      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onToggle} />
        </div>
      )}
    </>
  )
}

export default Sidebar
