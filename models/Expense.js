// backend/models/Expense.js

const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  // User kis account se pay kar raha hai (optional)
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
  },
  paymentMethod: String,
  note: String,
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);