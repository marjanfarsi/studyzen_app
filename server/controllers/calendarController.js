const Task = require('../models/Task');

// Get tasks for a specific date range
exports.getTasksByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const query = {};
    if (startDate && endDate) {
      query.dueDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const tasks = await Task.find(query).sort({ dueDate: 1 });
    
    res.json({ tasks });
  } catch (error) {
    console.error('Calendar fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch calendar tasks' });
  }
};

// Get tasks grouped by date
exports.getTasksByMonth = async (req, res) => {
  try {
    const { year, month } = req.params;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const tasks = await Task.find({
      dueDate: {
        $gte: startDate,
        $lte: endDate
      }
    }).sort({ dueDate: 1 });
    
    // Group tasks by date
    const tasksByDate = {};
    tasks.forEach(task => {
      const dateKey = task.dueDate.toISOString().split('T')[0];
      if (!tasksByDate[dateKey]) {
        tasksByDate[dateKey] = [];
      }
      tasksByDate[dateKey].push(task);
    });
    
    res.json({ tasksByDate, tasks });
  } catch (error) {
    console.error('Monthly calendar fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch monthly calendar' });
  }
};