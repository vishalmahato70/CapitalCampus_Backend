// backend/models/CreditCard.js

const mongoose = require('mongoose');

const creditCardSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },  // slug/unique identifier
  name: String,
  shortName: String,
  annualFee: Number,
  apr: Number,
  rewards: String,
  lounge: String,
  description: String,
  keyBenefits: [String],
  fees: [String],
});

module.exports = mongoose.model('CreditCard', creditCardSchema);



