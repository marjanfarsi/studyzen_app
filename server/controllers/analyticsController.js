const Task = require('../models/Task');

// Get overall statistics
exports.getStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ completed: true });
    const pendingTasks = totalTasks - completedTasks;
    
    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    
    res.json({
      stats: {
        total: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
        completionRate: Math.round(completionRate)
      }
    });
  } catch (error) {
    console.error('Stats fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

// Get productivity trends
exports.getProductivityTrends = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const tasks = await Task.find({
      updatedAt: { $gte: startDate }
    }).sort({ updatedAt: 1 });
    
    // Group by date
    const trendData = {};
    const dateRange = [];
    
    for (let i = parseInt(days) - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateKey = date.toISOString().split('T')[0];
      dateRange.push(dateKey);
      trendData[dateKey] = { completed: 0, created: 0 };
    }
    
    tasks.forEach(task => {
      const dateKey = task.updatedAt.toISOString().split('T')[0];
      if (trendData[dateKey]) {
        if (task.completed) {
          trendData[dateKey].completed++;
        }
        trendData[dateKey].created++;
      }
    });
    
    const trends = dateRange.map(date => ({
      date,
      completed: trendData[date].completed,
      created: trendData[date].created
    }));
    
    res.json({ trends });
  } catch (error) {
    console.error('Trends fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch productivity trends' });
  }
};

// Get course-wise statistics
exports.getCourseStats = async (req, res) => {
  try {
    const tasks = await Task.find();
    
    const courseStats = {};
    tasks.forEach(task => {
      if (!courseStats[task.course]) {
        courseStats[task.course] = {
          total: 0,
          completed: 0,
          pending: 0
        };
      }
      courseStats[task.course].total++;
      if (task.completed) {
        courseStats[task.course].completed++;
      } else {
        courseStats[task.course].pending++;
      }
    });
    
    const stats = Object.entries(courseStats).map(([course, data]) => ({
      course,
      ...data,
      completionRate: Math.round((data.completed / data.total) * 100)
    }));
    
    res.json({ courseStats: stats });
  } catch (error) {
    console.error('Course stats fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch course statistics' });
  }
};