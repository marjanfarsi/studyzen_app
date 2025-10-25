import React from 'react'
import { Filter, SortAsc } from 'lucide-react'
import { useTask } from '../contexts/TaskContext'

const TaskFilters = () => {
  const { filter, setFilter, sortBy, setSortBy } = useTask()

  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
    { value: 'overdue', label: 'Overdue' }
  ]

  const sortOptions = [
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'title', label: 'Title' },
    { value: 'createdAt', label: 'Created Date' }
  ]

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Filter */}
        <div className="flex-1">
          <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </label>
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === f.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="w-full sm:w-48">
          <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2 flex items-center">
            <SortAsc className="h-4 w-4 mr-2" />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-select w-full"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default TaskFilters