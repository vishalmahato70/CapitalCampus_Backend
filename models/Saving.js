// backend/models/Saving.js

const mongoose = require('mongoose');

const savingSchema = new mongoose.Schema({
  // Har saving entry ko ek user se jodein
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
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
  // User kis account se paisa transfer kar raha hai (optional)
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
  },
  platform: String,
  note: String,
}, { timestamps: true });

module.exports = mongoose.model('Saving', savingSchema);