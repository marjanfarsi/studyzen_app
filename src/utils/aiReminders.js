/**
 * AI Reminder Generation Utility
 * Generates intelligent reminders for tasks based on due dates and complexity
 */

const reminderTemplates = {
  start: [
    "Time to get started on '{title}'! Breaking it down into smaller steps will make it manageable.",
    "Hey! Consider beginning '{title}' today. Starting early reduces last-minute stress.",
    "It's a good time to start working on '{title}'. You've got this!",
    "Ready to tackle '{title}'? Starting now gives you plenty of time to do your best work.",
    "Let's kickstart '{title}'! Early preparation leads to better results."
  ],
  midpoint: [
    "You're halfway to the deadline for '{title}'. How's your progress?",
    "Check-in time for '{title}'! Make sure you're on track with your timeline.",
    "Midpoint reminder: '{title}' is due soon. Review what you've completed so far.",
    "Time flies! '{title}' deadline is approaching. Assess your progress and adjust if needed.",
    "Halfway mark for '{title}'. This is a great time to review and refine your work."
  ],
  urgent: [
    "'{title}' is due very soon! Focus time - you can do this!",
    "Urgent: '{title}' deadline is tomorrow. Time to prioritize and finish strong!",
    "Final push for '{title}'! You're in the home stretch.",
    "'{title}' needs your attention NOW. Clear your schedule and focus!",
    "Crunch time for '{title}'! Stay focused and you'll get it done."
  ],
  crossCheck: [
    "Before submitting '{title}', take time to review and cross-check your work.",
    "Quality check: Review '{title}' for any errors or improvements.",
    "Final review reminder for '{title}'. Double-check everything before submission.",
    "'{title}' is almost ready! Run through your checklist one more time.",
    "Cross-check time for '{title}'. Fresh eyes can catch what you might have missed."
  ]
}

const priorityModifiers = {
  high: " This is a high-priority task - give it your full attention!",
  medium: " Stay focused and you'll complete this successfully.",
  low: " Take your time, but don't let it slip through the cracks."
}

/**
 * Calculate the optimal time to start a task based on estimated duration and due date
 */
export const calculateStartTime = (dueDate, estimatedHours = 2) => {
  const due = new Date(dueDate)
  const now = new Date()
  const hoursUntilDue = (due - now) / (1000 * 60 * 60)
  
  // Factor in some buffer time (1.5x the estimated time)
  const bufferMultiplier = 1.5
  const recommendedStartHours = estimatedHours * bufferMultiplier
  
  // If we should have started already, recommend starting now
  if (hoursUntilDue <= recommendedStartHours) {
    return now
  }
  
  // Otherwise, calculate when to start
  const startDate = new Date(due.getTime() - (recommendedStartHours * 60 * 60 * 1000))
  return startDate
}

/**
 * Generate AI-powered reminders for a task
 */
export const generateTaskReminders = (task) => {
  if (!task.dueDate) return []
  
  const now = new Date()
  const dueDate = new Date(task.dueDate)
  const hoursUntilDue = (dueDate - now) / (1000 * 60 * 60)
  const daysUntilDue = hoursUntilDue / 24
  
  const estimatedHours = task.estimatedTime || 2
  const startTime = calculateStartTime(task.dueDate, estimatedHours)
  const hoursUntilStart = (startTime - now) / (1000 * 60 * 60)
  
  const reminders = []
  
  // Don't generate reminders for completed tasks
  if (task.completed) return reminders
  
  // URGENT: Less than 24 hours until due
  if (hoursUntilDue > 0 && hoursUntilDue <= 24) {
    const template = reminderTemplates.urgent[Math.floor(Math.random() * reminderTemplates.urgent.length)]
    reminders.push({
      id: `${task.id}-urgent`,
      taskId: task.id,
      type: 'urgent',
      message: template.replace('{title}', task.title) + (priorityModifiers[task.priority] || ''),
      timestamp: now.toISOString(),
      dueDate: task.dueDate,
      priority: 'high'
    })
  }
  // START: Time to begin working
  else if (hoursUntilStart <= 0 && hoursUntilDue > 24) {
    const template = reminderTemplates.start[Math.floor(Math.random() * reminderTemplates.start.length)]
    reminders.push({
      id: `${task.id}-start`,
      taskId: task.id,
      type: 'start',
      message: template.replace('{title}', task.title) + (priorityModifiers[task.priority] || ''),
      timestamp: now.toISOString(),
      dueDate: task.dueDate,
      priority: task.priority || 'medium'
    })
  }
  // MIDPOINT: Check progress at midpoint
  else if (hoursUntilDue > 24 && hoursUntilDue <= (estimatedHours * 1.5) / 2 + 24) {
    const template = reminderTemplates.midpoint[Math.floor(Math.random() * reminderTemplates.midpoint.length)]
    reminders.push({
      id: `${task.id}-midpoint`,
      taskId: task.id,
      type: 'midpoint',
      message: template.replace('{title}', task.title),
      timestamp: now.toISOString(),
      dueDate: task.dueDate,
      priority: task.priority || 'medium'
    })
  }
  
  // CROSS-CHECK: 2-6 hours before due date
  if (hoursUntilDue > 2 && hoursUntilDue <= 6) {
    const template = reminderTemplates.crossCheck[Math.floor(Math.random() * reminderTemplates.crossCheck.length)]
    reminders.push({
      id: `${task.id}-crosscheck`,
      taskId: task.id,
      type: 'crossCheck',
      message: template.replace('{title}', task.title),
      timestamp: now.toISOString(),
      dueDate: task.dueDate,
      priority: 'medium'
    })
  }
  
  return reminders
}

/**
 * Get all active reminders for a list of tasks
 */
export const getAllReminders = (tasks) => {
  const allReminders = []
  
  tasks.forEach(task => {
    const taskReminders = generateTaskReminders(task)
    allReminders.push(...taskReminders)
  })
  
  // Sort by priority and timestamp
  return allReminders.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    const priorityDiff = (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
    
    if (priorityDiff !== 0) return priorityDiff
    
    return new Date(b.timestamp) - new Date(a.timestamp)
  })
}

/**
 * Get reminder statistics
 */
export const getReminderStats = (reminders) => {
  return {
    total: reminders.length,
    urgent: reminders.filter(r => r.type === 'urgent').length,
    start: reminders.filter(r => r.type === 'start').length,
    midpoint: reminders.filter(r => r.type === 'midpoint').length,
    crossCheck: reminders.filter(r => r.type === 'crossCheck').length
  }
}

/**
 * Format time remaining until due date
 */
export const formatTimeRemaining = (dueDate) => {
  const now = new Date()
  const due = new Date(dueDate)
  const diff = due - now
  
  if (diff < 0) return 'Overdue'
  
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(hours / 24)
  
  if (days > 1) return `${days} days`
  if (days === 1) return '1 day'
  if (hours > 1) return `${hours} hours`
  if (hours === 1) return '1 hour'
  return 'Less than 1 hour'
}