// backend/models/MutualFund.js

const mongoose = require('mongoose');

const mutualFundSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  amc: String,
  category: String,
  risk: String,
  expense: Number,
  returns: {
    "1Y": Number,
    "3Y": Number,
    "5Y": Number,
  },
  tags: [String],
});

module.exports = mongoose.model('MutualFund', mutualFundSchema);