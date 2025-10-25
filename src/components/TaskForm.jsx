import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, Flag, BookOpen, FileText, Save } from 'lucide-react'
import { useTask } from '../contexts/TaskContext'
import { useAuth } from '../contexts/AuthContext'

const TaskForm = ({ onClose, mode = 'create', task = null }) => {
  const { addTask, updateTask } = useTask()
  const { userProfile } = useAuth()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    course: '',
    priority: 'medium',
    dueDate: '',
    estimatedTime: '',
    tags: []
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [tagInput, setTagInput] = useState('')

  useEffect(() => {
    if (mode === 'edit' && task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        course: task.course || '',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        estimatedTime: task.estimatedTime || '',
        tags: task.tags || []
      })
    }
  }, [mode, task])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleTagAdd = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      const newTag = tagInput.trim()
      if (!formData.tags.includes(newTag)) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, newTag]
        }))
      }
      setTagInput('')
    }
  }

  const handleTagRemove = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (formData.dueDate && new Date(formData.dueDate) < new Date()) {
      newErrors.dueDate = 'Due date cannot be in the past'
    }

    if (formData.estimatedTime && (isNaN(formData.estimatedTime) || formData.estimatedTime <= 0)) {
      newErrors.estimatedTime = 'Estimated time must be a positive number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    try {
      const taskData = {
        ...formData,
        estimatedTime: formData.estimatedTime ? parseFloat(formData.estimatedTime) : null,
        dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null
      }

      if (mode === 'create') {
        await addTask(taskData)
      } else {
        await updateTask(task.id, taskData)
      }
      
      onClose()
    } catch (error) {
      setErrors({ submit: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const courses = userProfile?.courses || [
    'Mathematics',
    'Physics', 
    'Chemistry',
    'Biology',
    'Computer Science',
    'English',
    'History',
    'Geography'
  ]

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="flex min-h-full items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-secondary-800 rounded-lg shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-secondary-200 dark:border-secondary-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                  <FileText className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {mode === 'create' ? 'Create New Task' : 'Edit Task'}
                  </h2>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {mode === 'create' ? 'Add a new task to your list' : 'Update task details'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors duration-200"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="md:col-span-2 form-group">
                  <label htmlFor="title" className="form-label">
                    Task Title *
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    className={`form-input ${errors.title ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500' : ''}`}
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    aria-describedby={errors.title ? 'title-error' : undefined}
                  />
                  {errors.title && (
                    <p id="title-error" className="form-error">
                      {errors.title}
                    </p>
                  )}
                </div>

                {/* Course */}
                <div className="form-group">
                  <label htmlFor="course" className="form-label">
                    Course
                  </label>
                  <select
                    id="course"
                    name="course"
                    className="form-select"
                    value={formData.course}
                    onChange={handleChange}
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority */}
                <div className="form-group">
                  <label htmlFor="priority" className="form-label">
                    Priority
                  </label>
                  <div className="relative">
                    <Flag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
                    <select
                      id="priority"
                      name="priority"
                      className="form-select pl-10"
                      value={formData.priority}
                      onChange={handleChange}
                    >
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </div>
                </div>

                {/* Due Date */}
                <div className="form-group">
                  <label htmlFor="dueDate" className="form-label">
                    Due Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
                    <input
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      className={`form-input pl-10 ${errors.dueDate ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500' : ''}`}
                      value={formData.dueDate}
                      onChange={handleChange}
                      aria-describedby={errors.dueDate ? 'dueDate-error' : undefined}
                    />
                  </div>
                  {errors.dueDate && (
                    <p id="dueDate-error" className="form-error">
                      {errors.dueDate}
                    </p>
                  )}
                </div>

                {/* Estimated Time */}
                <div className="form-group">
                  <label htmlFor="estimatedTime" className="form-label">
                    Estimated Time (hours)
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
                    <input
                      id="estimatedTime"
                      name="estimatedTime"
                      type="number"
                      min="0.5"
                      step="0.5"
                      className={`form-input pl-10 ${errors.estimatedTime ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500' : ''}`}
                      placeholder="2.5"
                      value={formData.estimatedTime}
                      onChange={handleChange}
                      aria-describedby={errors.estimatedTime ? 'estimatedTime-error' : undefined}
                    />
                  </div>
                  {errors.estimatedTime && (
                    <p id="estimatedTime-error" className="form-error">
                      {errors.estimatedTime}
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  className="form-textarea"
                  placeholder="Enter task description (optional)"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              {/* Tags */}
              <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  Tags
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Add a tag and press Enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={handleTagAdd}
                    className="form-input"
                  />
                  {formData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleTagRemove(tag)}
                            className="ml-2 text-primary-500 hover:text-primary-700"
                            aria-label={`Remove ${tag} tag`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-700 rounded-lg p-4">
                  <p className="text-sm text-danger-600 dark:text-danger-400">
                    {errors.submit}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary flex items-center space-x-2"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>{mode === 'create' ? 'Create Task' : 'Update Task'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  )
}

export default TaskForm
