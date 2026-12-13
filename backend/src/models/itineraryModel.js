const pool = require('../config/db');

const Itinerary = {
  async create({ userId, title, destination, startDate, endDate, budget, travelStyle, interests, content }) {
    const result = await pool.query(
      `INSERT INTO itineraries
        (user_id, title, destination, start_date, end_date, budget, travel_style, interests, content)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [userId, title, destination, startDate, endDate, budget, travelStyle, interests, content]
    );
    return result.rows[0];
  },

  async findAllByUser(userId) {
    const result = await pool.query(
      `SELECT * FROM itineraries WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async findById(id, userId) {
    const result = await pool.query(
      `SELECT * FROM itineraries WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );
    return result.rows[0];
  },

  async update(id, userId, { title, destination, startDate, endDate, budget, travelStyle, interests, content }) {
    const result = await pool.query(
      `UPDATE itineraries
       SET title = COALESCE($1, title),
           destination = COALESCE($2, destination),
           start_date = COALESCE($3, start_date),
           end_date = COALESCE($4, end_date),
           budget = COALESCE($5, budget),
           travel_style = COALESCE($6, travel_style),
           interests = COALESCE($7, interests),
           content = COALESCE($8, content),
           updated_at = NOW()
       WHERE id = $9 AND user_id = $10
       RETURNING *`,
      [title, destination, startDate, endDate, budget, travelStyle, interests, content, id, userId]
    );
    return result.rows[0];
  },

  async delete(id, userId) {
    const result = await pool.query(
      `DELETE FROM itineraries WHERE id = $1 AND user_id = $2 RETURNING id`,
      [id, userId]
    );
    return result.rows[0];
  },
};

module.exports = Itinerary;
