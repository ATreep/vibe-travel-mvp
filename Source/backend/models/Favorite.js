const db = require('../config/database');

class Favorite {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO favorites (user_id, travel_experience_id, created_at) VALUES (?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.userId, data.travelExperienceId, now], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, createdAt: now });
      });
    });
  }

  static findByUserId(userId, page = 1, pageSize = 10) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT f.*, 
               te.title, te.subtitle, te.location,
               et.id as experience_type_id, et.name as experience_type_name,
               vs.id as visual_style_id, vs.name as visual_style_name,
               nl.id as niche_level_id, nl.name as niche_level_name,
               te.view_count, te.favorite_count,
               (SELECT url FROM images WHERE travel_experience_id = te.id ORDER BY sort_order ASC LIMIT 1) as cover_image
        FROM favorites f 
        LEFT JOIN travel_experiences te ON f.travel_experience_id = te.id
        LEFT JOIN experience_types et ON te.experience_type_id = et.id
        LEFT JOIN visual_styles vs ON te.visual_style_id = vs.id
        LEFT JOIN niche_levels nl ON te.niche_level_id = nl.id
        WHERE f.user_id = ? 
        ORDER BY f.created_at DESC 
        LIMIT ? OFFSET ?
      `;
      db.all(sql, [userId, pageSize, (page - 1) * pageSize], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static countByUserId(userId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM favorites WHERE user_id = ?`;
      db.get(sql, [userId], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static findByUserAndExperience(userId, experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM favorites WHERE user_id = ? AND travel_experience_id = ?`;
      db.get(sql, [userId, experienceId], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static delete(userId, experienceId) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM favorites WHERE user_id = ? AND travel_experience_id = ?`;
      db.run(sql, [userId, experienceId], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM favorites`;
      db.get(sql, [], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }
}

module.exports = Favorite;
