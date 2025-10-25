const db = require('../config/database');

// Get tasks for a specific date range
exports.getTasksByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let sql = 'SELECT * FROM tasks';
    let params = [];
    
    if (startDate && endDate) {
      sql += ' WHERE due_date BETWEEN ? AND ?';
      params = [startDate, endDate];
    }
    
    sql += ' ORDER BY due_date ASC';
    
    const tasks = await db.query(sql, params);
    
    // Parse JSON fields
    tasks.forEach(task => {
      if (task.tags) task.tags = JSON.parse(task.tags);
    });
    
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
    
    const startDate = new Date(year, month - 1, 1).toISOString().split('T')[0];
    const endDate = new Date(year, month, 0).toISOString().split('T')[0];
    
    const sql = `
      SELECT * FROM tasks
      WHERE due_date BETWEEN ? AND ?
      ORDER BY due_date ASC
    `;
    
    const tasks = await db.query(sql, [startDate, endDate]);
    
    // Parse JSON fields and group by date
    const tasksByDate = {};
    tasks.forEach(task => {
      if (task.tags) task.tags = JSON.parse(task.tags);
      const dateKey = task.due_date.split('T')[0];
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