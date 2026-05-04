// backend/controllers/incomeController.js

const Income = require('../models/Income');

// @desc    Get all income for logged in user
// @route   GET /api/v1/incomes
// @access  Private
exports.getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user.id }).sort({ date: -1 });
    res.json(incomes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add new income for logged in user
// @route   POST /api/v1/incomes
// @access  Private
exports.addIncome = async (req, res) => {
  const { sourceType, title, amount, date, accountId, note } = req.body;
  try {
    const newIncome = new Income({
      user: req.user.id,
      sourceType,
      title,
      amount,
      date,
      accountId,
      note,
    });
    const income = await newIncome.save();
    res.json(income);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ msg: 'Income entry not found' });
    }

    // Make sure the user owns the income entry
    if (income.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await income.deleteOne();

    res.json({ msg: 'Income entry removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};