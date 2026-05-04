// backend/controllers/accountController.js

const Account = require('../models/Account');

// @route   GET api/v1/accounts
// @desc    Logged-in user ke saare accounts fetch karein
// @access  Private
exports.getAccounts = async (req, res) => {
  try {
    // req.user.id humein auth middleware se mil raha hai
    const accounts = await Account.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(accounts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   POST api/v1/accounts
// @desc    Ek naya account banayein
// @access  Private
exports.addAccount = async (req, res) => {
  const { type, name, institution, numberMasked, balance } = req.body;

  try {
    const newAccount = new Account({
      user: req.user.id,
      type,
      name,
      institution,
      numberMasked,
      balance,
    });

    const account = await newAccount.save();
    res.json(account);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};


exports.deleteAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ msg: 'Account not found' });
    }
    // Check karein ki account user ka hi hai
    if (account.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    await account.deleteOne();
    res.json({ msg: 'Account removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};