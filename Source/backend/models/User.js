const db = require('../config/database');

class User {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO users (phone_email, password, nickname, avatar, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.phoneEmail, data.password, data.nickname, data.avatar || null, now, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, createdAt: now, lastLoginAt: now });
      });
    });
  }

  static findAll(page = 1, pageSize = 10, keyword = null) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT * FROM users`;
      let params = [];
      if (keyword) {
        sql += ` WHERE nickname LIKE ? OR phone_email LIKE ?`;
        const keywordParam = `%${keyword}%`;
        params.push(keywordParam, keywordParam);
      }
      sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
      params.push(pageSize, (page - 1) * pageSize);
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static countAll(keyword = null) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT COUNT(*) as total FROM users`;
      let params = [];
      if (keyword) {
        sql += ` WHERE nickname LIKE ? OR phone_email LIKE ?`;
        const keywordParam = `%${keyword}%`;
        params.push(keywordParam, keywordParam);
      }
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM users WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static findByPhoneEmail(phoneEmail) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM users WHERE phone_email = ?`;
      db.get(sql, [phoneEmail], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static updateLastLogin(id) {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE users SET last_login_at = ? WHERE id = ?`;
      const now = new Date().toISOString();
      db.run(sql, [now, id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static update(id, data) {
    return new Promise((resolve, reject) => {
      const updates = [];
      const params = [];
      
      if (data.nickname !== undefined) {
        updates.push('nickname = ?');
        params.push(data.nickname);
      }
      if (data.avatar !== undefined) {
        updates.push('avatar = ?');
        params.push(data.avatar);
      }
      
      if (updates.length === 0) {
        resolve(null);
        return;
      }
      
      params.push(id);
      const sql = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
      db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }

  static count() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM users`;
      db.get(sql, [], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }
}

module.exports = User;
