const express = require('express');
const { body } = require('express-validator');
const tradeController = require('../controllers/tradeController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Create trade
router.post('/',
  body('symbol').trim().notEmpty(),
  body('entryPrice').isFloat({ min: 0 }),
  body('quantity').isInt({ min: 1 }),
  body('tradeType').isIn(['long', 'short']),
  tradeController.createTrade
);

// Get all trades
router.get('/', tradeController.getTrades);

// Get single trade
router.get('/:tradeId', tradeController.getTrade);

// Update trade
router.put('/:tradeId',
  body('symbol').trim().notEmpty(),
  body('entryPrice').isFloat({ min: 0 }),
  body('quantity').isInt({ min: 1 }),
  body('tradeType').isIn(['long', 'short']),
  tradeController.updateTrade
);

// Delete trade
router.delete('/:tradeId', tradeController.deleteTrade);

module.exports = router;
