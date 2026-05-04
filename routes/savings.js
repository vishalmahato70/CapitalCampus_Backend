// backend/routes/savings.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getSavings, addSaving, deleteSaving } = require('../controllers/savingController');

router.route('/').get(auth, getSavings).post(auth, addSaving);

router.route('/:id')
  .delete(auth, deleteSaving);

module.exports = router;