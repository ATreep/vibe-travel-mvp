const db = require('../config/database');

class Comment {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO comments (user_id, travel_experience_id, content, created_at) VALUES (?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.userId, data.travelExperienceId, data.content, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, createdAt: now });
      });
    });
  }

  static findByExperienceId(experienceId, page = 1, pageSize = 10) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT c.*, u.nickname, u.avatar FROM comments c LEFT JOIN users u ON c.user_id = u.id WHERE c.travel_experience_id = ? ORDER BY c.created_at DESC LIMIT ? OFFSET ?`;
      db.all(sql, [experienceId, pageSize, (page - 1) * pageSize], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static countByExperienceId(experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM comments WHERE travel_experience_id = ?`;
      db.get(sql, [experienceId], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM comments WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static count() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM comments`;
      db.get(sql, [], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }
}

module.exports = Comment;
