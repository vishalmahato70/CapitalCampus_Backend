// backend/routes/incomes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getIncomes, addIncome, deleteIncome } = require('../controllers/incomeController');

router.route('/').get(auth, getIncomes).post(auth, addIncome);

router.route('/:id')
  .delete(auth, deleteIncome);

module.exports = router;