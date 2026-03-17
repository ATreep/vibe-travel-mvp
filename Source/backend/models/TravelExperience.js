const db = require('../config/database');

class TravelExperience {
  static create(data) {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO travel_experiences (title, subtitle, description, location, experience_type_id, visual_style_id, niche_level_id, created_at, updated_at, view_count, favorite_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
      const now = new Date().toISOString();
      db.run(sql, [data.title, data.subtitle, data.description, data.location, data.experienceTypeId, data.visualStyleId, data.nicheLevelId, now, now, 0, 0], function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...data, createdAt: now, updatedAt: now, viewCount: 0, favoriteCount: 0 });
      });
    });
  }

  static findAll(page = 1, pageSize = 10, filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = `
        SELECT te.*, 
               et.id as experience_type_id, et.name as experience_type_name, et.description as experience_type_description,
               vs.id as visual_style_id, vs.name as visual_style_name, vs.description as visual_style_description,
               nl.id as niche_level_id, nl.name as niche_level_name, nl.description as niche_level_description,
               (SELECT url FROM images WHERE travel_experience_id = te.id ORDER BY sort_order ASC LIMIT 1) as cover_image
        FROM travel_experiences te
        LEFT JOIN experience_types et ON te.experience_type_id = et.id
        LEFT JOIN visual_styles vs ON te.visual_style_id = vs.id
        LEFT JOIN niche_levels nl ON te.niche_level_id = nl.id
      `;
      let params = [];
      let whereClauses = [];
      
      if (filters.experienceTypeId) {
        whereClauses.push('te.experience_type_id = ?');
        params.push(filters.experienceTypeId);
      }
      if (filters.visualStyleId) {
        whereClauses.push('te.visual_style_id = ?');
        params.push(filters.visualStyleId);
      }
      if (filters.nicheLevelId) {
        whereClauses.push('te.niche_level_id = ?');
        params.push(filters.nicheLevelId);
      }
      if (filters.keyword) {
        whereClauses.push('(te.title LIKE ? OR te.subtitle LIKE ? OR te.location LIKE ?)');
        const keywordParam = `%${filters.keyword}%`;
        params.push(keywordParam, keywordParam, keywordParam);
      }
      
      if (whereClauses.length > 0) {
        sql += ` WHERE ${whereClauses.join(' AND ')}`;
      }
      
      sql += ` ORDER BY te.view_count DESC, te.created_at DESC LIMIT ? OFFSET ?`;
      params.push(pageSize, (page - 1) * pageSize);
      
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static count(filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT COUNT(*) as total FROM travel_experiences te`;
      let params = [];
      let whereClauses = [];
      
      if (filters.experienceTypeId) {
        whereClauses.push('te.experience_type_id = ?');
        params.push(filters.experienceTypeId);
      }
      if (filters.visualStyleId) {
        whereClauses.push('te.visual_style_id = ?');
        params.push(filters.visualStyleId);
      }
      if (filters.nicheLevelId) {
        whereClauses.push('te.niche_level_id = ?');
        params.push(filters.nicheLevelId);
      }
      if (filters.keyword) {
        whereClauses.push('(te.title LIKE ? OR te.subtitle LIKE ? OR te.location LIKE ?)');
        const keywordParam = `%${filters.keyword}%`;
        params.push(keywordParam, keywordParam, keywordParam);
      }
      
      if (whereClauses.length > 0) {
        sql += ` WHERE ${whereClauses.join(' AND ')}`;
      }
      
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM travel_experiences WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static findWithDetails(id) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT te.*, 
               et.id as experience_type_id, et.name as experience_type_name, et.description as experience_type_description,
               vs.id as visual_style_id, vs.name as visual_style_name, vs.description as visual_style_description,
               nl.id as niche_level_id, nl.name as niche_level_name, nl.description as niche_level_description
        FROM travel_experiences te
        LEFT JOIN experience_types et ON te.experience_type_id = et.id
        LEFT JOIN visual_styles vs ON te.visual_style_id = vs.id
        LEFT JOIN niche_levels nl ON te.niche_level_id = nl.id
        WHERE te.id = ?
      `;
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static findAllWithDetails() {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT te.*, 
               et.name as experience_type_name, 
               vs.name as visual_style_name, 
               nl.name as niche_level_name
        FROM travel_experiences te
        LEFT JOIN experience_types et ON te.experience_type_id = et.id
        LEFT JOIN visual_styles vs ON te.visual_style_id = vs.id
        LEFT JOIN niche_levels nl ON te.niche_level_id = nl.id
      `;
      db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static incrementViewCount(id) {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE travel_experiences SET view_count = view_count + 1 WHERE id = ?`;
      db.run(sql, [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static updateFavoriteCount(id, delta) {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE travel_experiences SET favorite_count = favorite_count + ? WHERE id = ?`;
      db.run(sql, [delta, id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static update(id, data) {
    return new Promise((resolve, reject) => {
      const updates = [];
      const params = [];
      
      if (data.title !== undefined) {
        updates.push('title = ?');
        params.push(data.title);
      }
      if (data.subtitle !== undefined) {
        updates.push('subtitle = ?');
        params.push(data.subtitle);
      }
      if (data.description !== undefined) {
        updates.push('description = ?');
        params.push(data.description);
      }
      if (data.location !== undefined) {
        updates.push('location = ?');
        params.push(data.location);
      }
      if (data.experienceTypeId !== undefined) {
        updates.push('experience_type_id = ?');
        params.push(data.experienceTypeId);
      }
      if (data.visualStyleId !== undefined) {
        updates.push('visual_style_id = ?');
        params.push(data.visualStyleId);
      }
      if (data.nicheLevelId !== undefined) {
        updates.push('niche_level_id = ?');
        params.push(data.nicheLevelId);
      }
      
      if (updates.length === 0) {
        resolve(null);
        return;
      }
      
      updates.push('updated_at = ?');
      params.push(new Date().toISOString());
      params.push(id);
      
      const sql = `UPDATE travel_experiences SET ${updates.join(', ')} WHERE id = ?`;
      db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const sql = `DELETE FROM travel_experiences WHERE id = ?`;
      db.run(sql, [id], function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }

  static count() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COUNT(*) as total FROM travel_experiences`;
      db.get(sql, [], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static getTotalViews() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT COALESCE(SUM(view_count), 0) as total FROM travel_experiences`;
      db.get(sql, [], (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });
  }

  static getTopExperiences(limit = 5) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT id, title, view_count, favorite_count FROM travel_experiences ORDER BY view_count DESC LIMIT ?`;
      db.all(sql, [limit], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}

module.exports = TravelExperience;
