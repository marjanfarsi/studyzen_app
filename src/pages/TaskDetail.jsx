import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Flag, Tag, BookOpen } from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import HomeworkAnalyzer from '../components/HomeworkAnalyzer';
import RubricChecker from '../components/RubricChecker';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks } = useTask();
  const [activeTab, setActiveTab] = useState('analyze');
  const [task, setTask] = useState(null);

  useEffect(() => {
    const foundTask = tasks.find(t => t.id === parseInt(id));
    if (foundTask) {
      setTask(foundTask);
    } else {
      navigate('/tasks');
    }
  }, [id, tasks, navigate]);

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading task...</p>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/tasks')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Tasks
        </button>

        {/* Task Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {task.title}
              </h1>
              <p className="text-lg text-blue-600 dark:text-blue-400 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                {task.course}
              </p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getPriorityColor(task.priority)}`}>
              {task.priority?.toUpperCase() || 'NORMAL'}
            </span>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
            {task.description}
          </p>

          {/* Task Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Time</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {task.estimatedTime || 'N/A'} hours
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <Flag className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Priority</p>
                <p className="font-semibold text-gray-900 dark:text-white capitalize">
                  {task.priority || 'Normal'}
                </p>
              </div>
            </div>
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              {task.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* AI Features Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
        >
          {/* Tab Headers */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'analyze'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              AI Analysis
            </button>
            <button
              onClick={() => setActiveTab('rubric')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'rubric'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              Rubric Check
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'analyze' ? (
              <HomeworkAnalyzer homework={task} />
            ) : (
              <RubricChecker task={task} />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TaskDetail;