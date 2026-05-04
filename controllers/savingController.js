// backend/controllers/savingController.js

const Saving = require('../models/Saving');

// @desc    Get all savings for logged in user
// @route   GET /api/v1/savings
// @access  Private
exports.getSavings = async (req, res) => {
  try {
    const savings = await Saving.find({ user: req.user.id }).sort({ date: -1 });
    res.json(savings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add new saving for logged in user
// @route   POST /api/v1/savings
// @access  Private
exports.addSaving = async (req, res) => {
  const { type, title, amount, date, accountId, platform, note } = req.body;
  try {
    const newSaving = new Saving({
      user: req.user.id,
      type,
      title,
      amount,
      date,
      accountId,
      platform,
      note,
    });
    const saving = await newSaving.save();
    res.json(saving);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteSaving = async (req, res) => {
  try {
    const saving = await Saving.findById(req.params.id);

    if (!saving) {
      return res.status(404).json({ msg: 'Saving entry not found' });
    }

    // Make sure the user owns the saving entry
    if (saving.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await saving.deleteOne();

    res.json({ msg: 'Saving entry removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};