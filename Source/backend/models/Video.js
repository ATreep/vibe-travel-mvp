const db = require('../config/database');

class Video {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO videos (travel_experience_id, url, cover_url, sort_order, description, uploaded_at) VALUES (?, ?, ?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.travelExperienceId, data.url, data.coverUrl || null, data.sortOrder || 0, data.description || null, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, uploadedAt: now });
      });
    });
  }

  static bulkCreate(videos, travelExperienceId) {
    return Promise.all(videos.map(vid => Video.create({
      travelExperienceId,
      url: vid.videoUrl,
      coverUrl: vid.coverUrl,
      sortOrder: vid.videoOrder,
      description: vid.description
    })));
  }

  static deleteByExperienceId(experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM videos WHERE travel_experience_id = ?`;
      db.run(sql, [experienceId], function(err) {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static findByExperienceId(experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM videos WHERE travel_experience_id = ? ORDER BY sort_order ASC`;
      db.all(sql, [experienceId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM videos WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = Video;
