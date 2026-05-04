// backend/routes/accounts.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // Hamara auth middleware
const { getAccounts, addAccount, deleteAccount } = require('../controllers/accountController');

// In sabhi routes ko access karne ke liye user ko logged-in hona zaroori hai.
// Isliye hum `auth` middleware ka istemal kar rahe hain.

router.route('/')
  .get(auth, getAccounts)
  .post(auth, addAccount);

router.route('/:id').delete(auth, deleteAccount);  

module.exports = router;