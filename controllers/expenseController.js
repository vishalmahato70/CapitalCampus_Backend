// backend/controllers/expenseController.js

const Expense = require('../models/Expense');

// @desc    Get all expenses for logged in user
// @route   GET /api/v1/expenses
// @access  Private
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add new expense for logged in user
// @route   POST /api/v1/expenses
// @access  Private
exports.addExpense = async (req, res) => {
  const { category, title, amount, date, accountId, paymentMethod, note } = req.body;
  try {
    const newExpense = new Expense({
      user: req.user.id,
      category,
      title,
      amount,
      date,
      accountId,
      paymentMethod,
      note,
    });
    const expense = await newExpense.save();
    res.json(expense);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ msg: 'Expense not found' });
    }
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    await expense.deleteOne();
    res.json({ msg: 'Expense removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};