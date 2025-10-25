import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { TaskProvider } from './contexts/TaskContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import RubricChecker from './components/RubricChecker'
import Analytics from './pages/Analytics'
import Calendar from './pages/Calendar'
import StudyGroups from './pages/StudyGroups'
import TaskDetail from './pages/TaskDetail'

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <TaskProvider>
          <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 transition-colors duration-300">
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="tasks" element={<Tasks />} />
                <Route path="tasks/:id" element={<TaskDetail />} />
                <Route path="rubric-checker" element={<RubricChecker />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="study-groups" element={<StudyGroups />} />
              </Route>
            </Routes>
          </div>
        </TaskProvider>
      </NotificationProvider>
    </ThemeProvider>
  )
}

export default App