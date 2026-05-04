// backend/models/Account.js

const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  // Har account ko ek user se jodein
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // 'User' model se reference
    required: true,
  },
  type: {
    type: String,
    enum: ["bank", "wallet", "card"],
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  institution: String,
  numberMasked: String,
  balance: {
    type: Number,
    default: 0,
  },
}, { timestamps: true }); // timestamps adds createdAt and updatedAt fields

module.exports = mongoose.model('Account', accountSchema);