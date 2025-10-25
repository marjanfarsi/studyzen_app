const db = require('../config/database');

// Get overall statistics
exports.getStats = async (req, res) => {
  try {
    const totalResult = await db.get('SELECT COUNT(*) as count FROM tasks');
    const completedResult = await db.get('SELECT COUNT(*) as count FROM tasks WHERE completed = 1');
    
    const total = totalResult.count;
    const completed = completedResult.count;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    res.json({
      stats: {
        total,
        completed,
        pending,
        completionRate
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
    
    const sql = `
      SELECT 
        DATE(updated_at) as date,
        SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed,
        COUNT(*) as created
      FROM tasks
      WHERE updated_at >= ?
      GROUP BY DATE(updated_at)
      ORDER BY date ASC
    `;
    
    const results = await db.query(sql, [startDate.toISOString()]);
    
    // Fill in missing dates with zeros
    const trends = [];
    for (let i = parseInt(days) - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateKey = date.toISOString().split('T')[0];
      
      const existing = results.find(r => r.date === dateKey);
      trends.push({
        date: dateKey,
        completed: existing ? existing.completed : 0,
        created: existing ? existing.created : 0
      });
    }
    
    res.json({ trends });
  } catch (error) {
    console.error('Trends fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch productivity trends' });
  }
};

// Get course-wise statistics
exports.getCourseStats = async (req, res) => {
  try {
    const sql = `
      SELECT 
        course,
        COUNT(*) as total,
        SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN completed = 0 THEN 1 ELSE 0 END) as pending
      FROM tasks
      WHERE course IS NOT NULL AND course != ''
      GROUP BY course
    `;
    
    const results = await db.query(sql, []);
    
    const courseStats = results.map(row => ({
      course: row.course,
      total: row.total,
      completed: row.completed,
      pending: row.pending,
      completionRate: Math.round((row.completed / row.total) * 100)
    }));
    
    res.json({ courseStats });
  } catch (error) {
    console.error('Course stats fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch course statistics' });
  }
};