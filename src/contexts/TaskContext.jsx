import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Dummy tasks for demo purposes
  const getDummyTasks = () => {
    const now = new Date();
    return [
      // Completed tasks
      {
        id: 'demo-1',
        title: 'Linear Algebra Problem Set',
        description: 'Complete problems 1-15 from Chapter 3',
        course: 'Mathematics',
        priority: 'high',
        dueDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 3,
        completed: true,
        tags: ['homework', 'algebra'],
        createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-2',
        title: 'Physics Lab Report',
        description: 'Write lab report for pendulum experiment',
        course: 'Physics',
        priority: 'medium',
        dueDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 4,
        completed: true,
        tags: ['lab', 'report'],
        createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-3',
        title: 'Chemistry Quiz Prep',
        description: 'Study chapters 5-7 for upcoming quiz',
        course: 'Chemistry',
        priority: 'high',
        dueDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 2,
        completed: true,
        tags: ['quiz', 'study'],
        createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-4',
        title: 'Data Structures Assignment',
        description: 'Implement Binary Search Tree',
        course: 'Computer Science',
        priority: 'high',
        dueDate: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 5,
        completed: true,
        tags: ['coding', 'assignment'],
        createdAt: new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-5',
        title: 'Biology Reading Assignment',
        description: 'Read chapters on cell biology',
        course: 'Biology',
        priority: 'low',
        dueDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 2,
        completed: true,
        tags: ['reading'],
        createdAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-6',
        title: 'Calculus Practice Problems',
        description: 'Complete integration exercises',
        course: 'Mathematics',
        priority: 'medium',
        dueDate: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 3,
        completed: true,
        tags: ['practice', 'calculus'],
        createdAt: new Date(now.getTime() - 9 * 24 * 60 * 60 * 1000).toISOString()
      },
      
      // Pending tasks
      {
        id: 'demo-7',
        title: 'Machine Learning Assignment',
        description: 'Train neural network model',
        course: 'Computer Science',
        priority: 'high',
        dueDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 6,
        completed: false,
        tags: ['ml', 'coding'],
        createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-8',
        title: 'Organic Chemistry Lab',
        description: 'Complete synthesis experiment',
        course: 'Chemistry',
        priority: 'high',
        dueDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 4,
        completed: false,
        tags: ['lab', 'experiment'],
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-9',
        title: 'Research Paper Draft',
        description: 'Write first draft of research paper',
        course: 'Biology',
        priority: 'medium',
        dueDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 8,
        completed: false,
        tags: ['research', 'writing'],
        createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-10',
        title: 'Electromagnetism Problem Set',
        description: 'Solve Maxwell equations problems',
        course: 'Physics',
        priority: 'medium',
        dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 4,
        completed: false,
        tags: ['homework', 'physics'],
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'demo-11',
        title: 'Database Design Project',
        description: 'Design normalized database schema',
        course: 'Computer Science',
        priority: 'high',
        dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 6,
        completed: false,
        tags: ['project', 'database'],
        createdAt: new Date().toISOString()
      },
      {
        id: 'demo-12',
        title: 'Statistics Homework',
        description: 'Complete probability distribution problems',
        course: 'Mathematics',
        priority: 'medium',
        dueDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 3,
        completed: false,
        tags: ['homework', 'statistics'],
        createdAt: new Date().toISOString()
      },
      {
        id: 'demo-13',
        title: 'Genetics Study Guide',
        description: 'Create study guide for midterm',
        course: 'Biology',
        priority: 'high',
        dueDate: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 5,
        completed: false,
        tags: ['study', 'exam'],
        createdAt: new Date().toISOString()
      },
      {
        id: 'demo-14',
        title: 'Thermodynamics Quiz',
        description: 'Review thermodynamics concepts',
        course: 'Physics',
        priority: 'high',
        dueDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedTime: 3,
        completed: false,
        tags: ['quiz', 'review'],
        createdAt: new Date().toISOString()
      }
    ];
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // FOR HACKATHON DEMO: Use dummy data to show realistic completion percentages
      setTasks(getDummyTasks());
      
      // Uncomment below to use real backend data:
      /*
      const tasksData = await api.getTasks();
      const transformedTasks = tasksData.map(task => ({
        id: task.id.toString(),
        title: task.title,
        description: task.description || '',
        course: task.course || '',
        priority: task.priority || 'medium',
        dueDate: task.due_date,
        estimatedTime: task.estimated_time || 0,
        completed: task.completed,
        tags: task.tags || [],
        createdAt: task.created_at
      }));
      
      if (transformedTasks.length === 0) {
        setTasks(getDummyTasks());
      } else {
        setTasks(transformedTasks);
      }
      */
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError(err.message || 'Failed to fetch tasks');
      setTasks(getDummyTasks());
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      setError(null);
      // Transform to backend format
      const backendTask = {
        title: taskData.title,
        description: taskData.description,
        course: taskData.course,
        priority: taskData.priority,
        dueDate: taskData.dueDate,
        estimatedTime: taskData.estimatedTime,
        tags: taskData.tags || []
      };
      
      const newTask = await api.createTask(backendTask);
      
      // Transform back to frontend format
      const transformedTask = {
        id: newTask.id.toString(),
        title: newTask.title,
        description: newTask.description || '',
        course: newTask.course || '',
        priority: newTask.priority || 'medium',
        dueDate: newTask.due_date,
        estimatedTime: newTask.estimated_time || 0,
        completed: newTask.completed,
        tags: newTask.tags || [],
        createdAt: newTask.created_at
      };
      
      setTasks(prev => [...prev, transformedTask]);
      return transformedTask;
    } catch (err) {
      console.error('Failed to add task:', err);
      setError(err.message || 'Failed to add task');
      throw err;
    }
  };

  const updateTask = async (id, updates) => {
    try {
      setError(null);
      // Transform to backend format
      const backendUpdates = {
        title: updates.title,
        description: updates.description,
        course: updates.course,
        priority: updates.priority,
        dueDate: updates.dueDate,
        estimatedTime: updates.estimatedTime,
        completed: updates.completed,
        tags: updates.tags
      };
      
      const updatedTask = await api.updateTask(id, backendUpdates);
      
      // Transform back to frontend format
      const transformedTask = {
        id: updatedTask.id.toString(),
        title: updatedTask.title,
        description: updatedTask.description || '',
        course: updatedTask.course || '',
        priority: updatedTask.priority || 'medium',
        dueDate: updatedTask.due_date,
        estimatedTime: updatedTask.estimated_time || 0,
        completed: updatedTask.completed,
        tags: updatedTask.tags || [],
        createdAt: updatedTask.created_at
      };
      
      setTasks(prev => prev.map(task => 
        task.id === id ? transformedTask : task
      ));
      return transformedTask;
    } catch (err) {
      console.error('Failed to update task:', err);
      setError(err.message || 'Failed to update task');
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      setError(null);
      await api.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError(err.message || 'Failed to delete task');
      throw err;
    }
  };

  const toggleTaskComplete = async (id) => {
    try {
      setError(null);
      const updatedTask = await api.toggleTaskComplete(id);
      
      // Transform back to frontend format
      const transformedTask = {
        id: updatedTask.id.toString(),
        title: updatedTask.title,
        description: updatedTask.description || '',
        course: updatedTask.course || '',
        priority: updatedTask.priority || 'medium',
        dueDate: updatedTask.due_date,
        estimatedTime: updatedTask.estimated_time || 0,
        completed: updatedTask.completed,
        tags: updatedTask.tags || [],
        createdAt: updatedTask.created_at
      };
      
      setTasks(prev => prev.map(task => 
        task.id === id ? transformedTask : task
      ));
    } catch (err) {
      console.error('Failed to toggle task:', err);
      setError(err.message || 'Failed to toggle task');
      throw err;
    }
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(task => 
      !task.completed && task.dueDate && new Date(task.dueDate) < new Date()
    ).length;
    
    return { total, completed, pending, overdue };
  };

  const getUpcomingTasks = (days = 7) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    return tasks
      .filter(task => {
        if (!task.dueDate || task.completed) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate >= now && dueDate <= futureDate;
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  };

  const getTasksByCourse = (course) => {
    return tasks.filter(task => task.course === course);
  };

  const value = {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    refreshTasks: fetchTasks,
    getTaskStats,
    getUpcomingTasks,
    getTasksByCourse
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};