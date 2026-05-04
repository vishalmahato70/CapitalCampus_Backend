// backend/routes/expenses.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getExpenses, addExpense, deleteExpense } = require('../controllers/expenseController');

router.route('/').get(auth, getExpenses).post(auth, addExpense);
router.route('/:id').delete(auth, deleteExpense);

module.exports = router;