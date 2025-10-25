import React from 'react'
import { TrendingUp } from 'lucide-react'

const ProgressChart = () => {
  // Mock data for demonstration
  const data = [
    { day: 'Mon', completed: 3 },
    { day: 'Tue', completed: 5 },
    { day: 'Wed', completed: 2 },
    { day: 'Thu', completed: 7 },
    { day: 'Fri', completed: 4 },
    { day: 'Sat', completed: 6 },
    { day: 'Sun', completed: 3 }
  ]

  const maxValue = Math.max(...data.map(d => d.completed))

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-secondary-600 dark:text-secondary-400">
          Tasks completed per day
        </span>
        <div className="flex items-center text-success-600">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="font-medium">+12% this week</span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2 h-40">
        {data.map((item, index) => (
          <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full bg-secondary-100 dark:bg-secondary-700 rounded-t-lg relative overflow-hidden">
              <div
                className="bg-primary-600 transition-all duration-500 rounded-t-lg"
                style={{
                  height: `${(item.completed / maxValue) * 140}px`,
                  minHeight: item.completed > 0 ? '8px' : '0'
                }}
              />
            </div>
            <span className="text-xs text-secondary-600 dark:text-secondary-400 font-medium">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgressChart