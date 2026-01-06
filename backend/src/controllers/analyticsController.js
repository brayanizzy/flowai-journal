const pool = require('../config/database');

// Get trading statistics
const getStatistics = async (req, res) => {
  try {
    const userId = req.userId;

    // Total trades
    const totalTradesResult = await pool.query(
      'SELECT COUNT(*) FROM trades WHERE user_id = $1',
      [userId]
    );

    // Winning trades
    const winningTradesResult = await pool.query(
      'SELECT COUNT(*) FROM trades WHERE user_id = $1 AND exit_price > entry_price',
      [userId]
    );

    // Total profit/loss
    const profitLossResult = await pool.query(
      'SELECT SUM((exit_price - entry_price) * quantity) as total_profit_loss FROM trades WHERE user_id = $1 AND exit_price IS NOT NULL',
      [userId]
    );

    // Average trade value
    const avgTradeResult = await pool.query(
      'SELECT AVG((exit_price - entry_price) * quantity) as avg_profit_loss FROM trades WHERE user_id = $1 AND exit_price IS NOT NULL',
      [userId]
    );

    const totalTrades = parseInt(totalTradesResult.rows[0].count);
    const winningTrades = parseInt(winningTradesResult.rows[0].count);
    const totalProfitLoss = profitLossResult.rows[0].total_profit_loss || 0;
    const avgProfitLoss = avgTradeResult.rows[0].avg_profit_loss || 0;
    const winRate = totalTrades > 0 ? (winningTrades / totalTrades * 100).toFixed(2) : 0;

    res.json({
      statistics: {
        totalTrades,
        winningTrades,
        totalProfitLoss: parseFloat(totalProfitLoss).toFixed(2),
        averageProfitLoss: parseFloat(avgProfitLoss).toFixed(2),
        winRate: parseFloat(winRate)
      }
    });
  } catch (err) {
    console.error('Get statistics error:', err);
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
};

// Get trades by symbol
const getTradesBySymbol = async (req, res) => {
  try {
    const userId = req.userId;

    const result = await pool.query(
      'SELECT symbol, COUNT(*) as count, AVG(entry_price) as avg_entry, AVG(exit_price) as avg_exit FROM trades WHERE user_id = $1 GROUP BY symbol ORDER BY count DESC',
      [userId]
    );

    res.json({
      symbols: result.rows
    });
  } catch (err) {
    console.error('Get trades by symbol error:', err);
    res.status(500).json({ error: 'Failed to retrieve symbol analysis' });
  }
};

// Get monthly performance
const getMonthlyPerformance = async (req, res) => {
  try {
    const userId = req.userId;

    const result = await pool.query(
      `SELECT 
        DATE_TRUNC('month', exit_date) as month,
        COUNT(*) as trades,
        SUM((exit_price - entry_price) * quantity) as profit_loss
      FROM trades 
      WHERE user_id = $1 AND exit_price IS NOT NULL
      GROUP BY DATE_TRUNC('month', exit_date)
      ORDER BY month DESC`,
      [userId]
    );

    res.json({
      monthlyPerformance: result.rows
    });
  } catch (err) {
    console.error('Get monthly performance error:', err);
    res.status(500).json({ error: 'Failed to retrieve monthly performance' });
  }
};

// Get best and worst trades
const getBestAndWorstTrades = async (req, res) => {
  try {
    const userId = req.userId;

    const bestResult = await pool.query(
      'SELECT * FROM trades WHERE user_id = $1 AND exit_price IS NOT NULL ORDER BY ((exit_price - entry_price) * quantity) DESC LIMIT 5',
      [userId]
    );

    const worstResult = await pool.query(
      'SELECT * FROM trades WHERE user_id = $1 AND exit_price IS NOT NULL ORDER BY ((exit_price - entry_price) * quantity) ASC LIMIT 5',
      [userId]
    );

    res.json({
      bestTrades: bestResult.rows,
      worstTrades: worstResult.rows
    });
  } catch (err) {
    console.error('Get best and worst trades error:', err);
    res.status(500).json({ error: 'Failed to retrieve trade analysis' });
  }
};

module.exports = {
  getStatistics,
  getTradesBySymbol,
  getMonthlyPerformance,
  getBestAndWorstTrades
};
