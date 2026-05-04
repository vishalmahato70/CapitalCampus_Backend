// backend/models/Income.js

const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema({
  // Har income entry ko ek user se jodein
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sourceType: {
    type: String,
    required: true,
  },
  title: String,
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  // User kis account me income receive kar raha hai (optional)
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
  },
  note: String,
}, { timestamps: true });

module.exports = mongoose.model('Income', incomeSchema);