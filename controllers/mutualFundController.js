const MutualFund = require('../models/MutualFund');

exports.getAllFunds = async (req, res) => {
  try {
    const funds = await MutualFund.find();
    res.json(funds);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFundById = async (req, res) => {
  try {
    const fund = await MutualFund.findOne({ id: req.params.fundId });
    if (!fund) {
      return res.status(404).json({ message: 'Mutual fund not found' });
    }
    res.json(fund);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFundsForCompare = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids)) {
      return res.status(400).json({ message: 'Fund IDs must be an array.' });
    }
    const funds = await MutualFund.find({ id: { $in: ids } });
    res.json(funds);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};