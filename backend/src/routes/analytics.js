const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Get statistics
router.get('/statistics', analyticsController.getStatistics);

// Get trades by symbol
router.get('/symbols', analyticsController.getTradesBySymbol);

// Get monthly performance
router.get('/monthly', analyticsController.getMonthlyPerformance);

// Get best and worst trades
router.get('/performance', analyticsController.getBestAndWorstTrades);

module.exports = router;
