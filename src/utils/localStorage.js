/**
 * Local Storage Utility
 * Provides fallback storage when Firebase is not available
 */

const STORAGE_KEYS = {
  TASKS: 'student_chaos_tasks',
  USER: 'student_chaos_user',
  SETTINGS: 'student_chaos_settings'
}

/**
 * Save data to local storage
 */
export const saveToLocalStorage = (key, data) => {
  try {
    const serialized = JSON.stringify(data)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.error('Error saving to localStorage:', error)
    return false
  }
}

/**
 * Load data from local storage
 */
export const loadFromLocalStorage = (key, defaultValue = null) => {
  try {
    const serialized = localStorage.getItem(key)
    if (serialized === null) {
      return defaultValue
    }
    return JSON.parse(serialized)
  } catch (error) {
    console.error('Error loading from localStorage:', error)
    return defaultValue
  }
}

/**
 * Remove data from local storage
 */
export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error('Error removing from localStorage:', error)
    return false
  }
}

/**
 * Clear all app data from local storage
 */
export const clearAllLocalStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    return true
  } catch (error) {
    console.error('Error clearing localStorage:', error)
    return false
  }
}

/**
 * Task-specific storage operations
 */
export const taskStorage = {
  getAll: () => loadFromLocalStorage(STORAGE_KEYS.TASKS, []),
  
  save: (tasks) => saveToLocalStorage(STORAGE_KEYS.TASKS, tasks),
  
  add: (task) => {
    const tasks = taskStorage.getAll()
    const newTask = {
      ...task,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tasks.push(newTask)
    taskStorage.save(tasks)
    return newTask
  },
  
  update: (taskId, updates) => {
    const tasks = taskStorage.getAll()
    const index = tasks.findIndex(t => t.id === taskId)
    if (index !== -1) {
      tasks[index] = {
        ...tasks[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      taskStorage.save(tasks)
      return tasks[index]
    }
    return null
  },
  
  delete: (taskId) => {
    const tasks = taskStorage.getAll()
    const filtered = tasks.filter(t => t.id !== taskId)
    taskStorage.save(filtered)
    return filtered.length < tasks.length
  },
  
  clear: () => saveToLocalStorage(STORAGE_KEYS.TASKS, [])
}

export { STORAGE_KEYS }