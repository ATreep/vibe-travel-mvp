const db = require('../config/database');

class NicheLevel {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO niche_levels (name, description, sort_order) VALUES (?, ?, ?)`;
      db.run(sql, [data.name, data.description || null, data.sortOrder || 0], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data });
      });
    });
  }

  static findAll() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM niche_levels ORDER BY sort_order ASC`;
      db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM niche_levels WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = NicheLevel;
