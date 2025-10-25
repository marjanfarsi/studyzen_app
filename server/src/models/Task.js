const db = require('../config/database');

class Task {
  static async create(taskData) {
    const { title, description, course, priority, dueDate, estimatedTime, tags = [] } = taskData;
    const sql = `
      INSERT INTO tasks (title, description, course, priority, due_date, estimated_time, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const tagsJson = JSON.stringify(tags);
    const result = await db.run(sql, [
      title,
      description || '',
      course || '',
      priority || 'medium',
      dueDate,
      estimatedTime || 0,
      tagsJson
    ]);
    return this.findById(result.id);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM tasks WHERE id = ?';
    const task = await db.get(sql, [id]);
    if (task && task.tags) {
      task.tags = JSON.parse(task.tags);
    }
    return task;
  }

  static async findAll() {
    const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
    const tasks = await db.query(sql, []);
    return tasks.map(task => {
      if (task.tags) {
        task.tags = JSON.parse(task.tags);
      }
      return task;
    });
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    if (updates.title !== undefined) {
      fields.push('title = ?');
      values.push(updates.title);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.course !== undefined) {
      fields.push('course = ?');
      values.push(updates.course);
    }
    if (updates.priority !== undefined) {
      fields.push('priority = ?');
      values.push(updates.priority);
    }
    if (updates.dueDate !== undefined) {
      fields.push('due_date = ?');
      values.push(updates.dueDate);
    }
    if (updates.estimatedTime !== undefined) {
      fields.push('estimated_time = ?');
      values.push(updates.estimatedTime);
    }
    if (updates.completed !== undefined) {
      fields.push('completed = ?');
      values.push(updates.completed ? 1 : 0);
    }
    if (updates.tags !== undefined) {
      fields.push('tags = ?');
      values.push(JSON.stringify(updates.tags));
    }

    values.push(id);

    const sql = `
      UPDATE tasks 
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    await db.run(sql, values);
    return this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM tasks WHERE id = ?';
    await db.run(sql, [id]);
  }

  static async toggleComplete(id) {
    const sql = 'UPDATE tasks SET completed = NOT completed WHERE id = ?';
    await db.run(sql, [id]);
    return this.findById(id);
  }
}

module.exports = Task;