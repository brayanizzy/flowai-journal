const pool = require('../config/database');
const { validationResult } = require('express-validator');

// Create a new trade
const createTrade = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { symbol, entryPrice, exitPrice, quantity, tradeType, notes, exitDate } = req.body;
    const userId = req.userId;

    const result = await pool.query(
      'INSERT INTO trades (user_id, symbol, entry_price, exit_price, quantity, trade_type, notes, exit_date) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [userId, symbol, entryPrice, exitPrice, quantity, tradeType, notes, exitDate]
    );

    res.status(201).json({
      message: 'Trade created successfully',
      trade: result.rows[0]
    });
  } catch (err) {
    console.error('Create trade error:', err);
    res.status(500).json({ error: 'Failed to create trade' });
  }
};

// Get all trades for user
const getTrades = async (req, res) => {
  try {
    const userId = req.userId;
    const { limit = 50, offset = 0 } = req.query;

    const result = await pool.query(
      'SELECT * FROM trades WHERE user_id = $1 ORDER BY entry_date DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );

    const countResult = await pool.query(
      'SELECT COUNT(*) FROM trades WHERE user_id = $1',
      [userId]
    );

    res.json({
      trades: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (err) {
    console.error('Get trades error:', err);
    res.status(500).json({ error: 'Failed to retrieve trades' });
  }
};

// Get single trade
const getTrade = async (req, res) => {
  try {
    const { tradeId } = req.params;
    const userId = req.userId;

    const result = await pool.query(
      'SELECT * FROM trades WHERE id = $1 AND user_id = $2',
      [tradeId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trade not found' });
    }

    res.json({ trade: result.rows[0] });
  } catch (err) {
    console.error('Get trade error:', err);
    res.status(500).json({ error: 'Failed to retrieve trade' });
  }
};

// Update trade
const updateTrade = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { tradeId } = req.params;
    const { symbol, entryPrice, exitPrice, quantity, tradeType, notes, exitDate } = req.body;
    const userId = req.userId;

    const result = await pool.query(
      'UPDATE trades SET symbol = $1, entry_price = $2, exit_price = $3, quantity = $4, trade_type = $5, notes = $6, exit_date = $7, updated_at = NOW() WHERE id = $8 AND user_id = $9 RETURNING *',
      [symbol, entryPrice, exitPrice, quantity, tradeType, notes, exitDate, tradeId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trade not found' });
    }

    res.json({
      message: 'Trade updated successfully',
      trade: result.rows[0]
    });
  } catch (err) {
    console.error('Update trade error:', err);
    res.status(500).json({ error: 'Failed to update trade' });
  }
};

// Delete trade
const deleteTrade = async (req, res) => {
  try {
    const { tradeId } = req.params;
    const userId = req.userId;

    const result = await pool.query(
      'DELETE FROM trades WHERE id = $1 AND user_id = $2 RETURNING id',
      [tradeId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trade not found' });
    }

    res.json({ message: 'Trade deleted successfully' });
  } catch (err) {
    console.error('Delete trade error:', err);
    res.status(500).json({ error: 'Failed to delete trade' });
  }
};

module.exports = {
  createTrade,
  getTrades,
  getTrade,
  updateTrade,
  deleteTrade
};
