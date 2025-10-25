const db = require('../config/database');

class StudyGroup {
  static async create(groupData) {
    const { name, description, course, meetingSchedule, topics = [], active = true } = groupData;
    const sql = `
      INSERT INTO study_groups (name, description, course, meeting_schedule, topics, active)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const meetingScheduleJson = JSON.stringify(meetingSchedule || {});
    const topicsJson = JSON.stringify(topics);
    
    const result = await db.run(sql, [
      name,
      description || '',
      course,
      meetingScheduleJson,
      topicsJson,
      active ? 1 : 0
    ]);
    return this.findById(result.id);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM study_groups WHERE id = ?';
    const group = await db.get(sql, [id]);
    if (group) {
      group.meetingSchedule = JSON.parse(group.meeting_schedule);
      group.topics = JSON.parse(group.topics);
      group.members = await this.getMembers(id);
      delete group.meeting_schedule;
    }
    return group;
  }

  static async findAll() {
    const sql = 'SELECT * FROM study_groups WHERE active = 1 ORDER BY created_at DESC';
    const groups = await db.query(sql, []);
    
    for (let group of groups) {
      group.meetingSchedule = JSON.parse(group.meeting_schedule);
      group.topics = JSON.parse(group.topics);
      group.members = await this.getMembers(group.id);
      delete group.meeting_schedule;
    }
    return groups;
  }

  static async update(id, updates) {
    const fields = [];
    const values = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.course !== undefined) {
      fields.push('course = ?');
      values.push(updates.course);
    }
    if (updates.meetingSchedule !== undefined) {
      fields.push('meeting_schedule = ?');
      values.push(JSON.stringify(updates.meetingSchedule));
    }
    if (updates.topics !== undefined) {
      fields.push('topics = ?');
      values.push(JSON.stringify(updates.topics));
    }
    if (updates.active !== undefined) {
      fields.push('active = ?');
      values.push(updates.active ? 1 : 0);
    }

    values.push(id);

    const sql = `
      UPDATE study_groups 
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    await db.run(sql, values);
    return this.findById(id);
  }

  static async delete(id) {
    const sql = 'UPDATE study_groups SET active = 0 WHERE id = ?';
    await db.run(sql, [id]);
  }

  static async getMembers(groupId) {
    const sql = 'SELECT * FROM study_group_members WHERE group_id = ?';
    return await db.query(sql, [groupId]);
  }

  static async addMember(groupId, memberData) {
    const { name, email, role = 'member' } = memberData;
    const sql = `
      INSERT INTO study_group_members (group_id, name, email, role)
      VALUES (?, ?, ?, ?)
    `;
    await db.run(sql, [groupId, name, email, role]);
    return this.findById(groupId);
  }
}

module.exports = StudyGroup;