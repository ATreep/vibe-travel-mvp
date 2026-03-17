const db = require('../config/database');

class Admin {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO admins (username, password, real_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.username, data.password, data.realName, now, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, createdAt: now, lastLoginAt: now });
      });
    });
  }

  static findAll() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM admins`;
      db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM admins WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static findByUsername(username) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM admins WHERE username = ?`;
      db.get(sql, [username], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static updateLastLogin(id) {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE admins SET last_login_at = ? WHERE id = ?`;
      const now = new Date().toISOString();
      db.run(sql, [now, id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

module.exports = Admin;
