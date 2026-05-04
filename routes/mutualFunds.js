const express = require('express');
const router = express.Router();
const { getAllFunds, getFundById, getFundsForCompare } = require('../controllers/mutualFundController');

router.get('/', getAllFunds);
router.get('/:fundId', getFundById);
router.post('/compare', getFundsForCompare);

module.exports = router;