const db = require('../config/database');

class User {
  static async create({ email, password, displayName, courses = [] }) {
    const sql = `
      INSERT INTO users (email, password, display_name, courses)
      VALUES (?, ?, ?, ?)
    `;
    const coursesJson = JSON.stringify(courses);
    const result = await db.run(sql, [email, password, displayName, coursesJson]);
    return this.findById(result.id);
  }

  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const user = await db.get(sql, [email]);
    if (user && user.courses) {
      user.courses = JSON.parse(user.courses);
    }
    return user;
  }

  static async findById(id) {
    const sql = 'SELECT * FROM users WHERE id = ?';
    const user = await db.get(sql, [id]);
    if (user && user.courses) {
      user.courses = JSON.parse(user.courses);
    }
    return user;
  }
}

module.exports = User;