const db = require('../config/database');

class Image {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO images (travel_experience_id, url, sort_order, description, uploaded_at) VALUES (?, ?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.travelExperienceId, data.url, data.sortOrder || 0, data.description || null, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, uploadedAt: now });
      });
    });
  }

  static bulkCreate(images, travelExperienceId) {
    return Promise.all(images.map(img => Image.create({
      travelExperienceId,
      url: img.imageUrl,
      sortOrder: img.imageOrder,
      description: img.description
    })));
  }

  static deleteByExperienceId(experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM images WHERE travel_experience_id = ?`;
      db.run(sql, [experienceId], function(err) {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static findByExperienceId(experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM images WHERE travel_experience_id = ? ORDER BY sort_order ASC`;
      db.all(sql, [experienceId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM images WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = Image;
