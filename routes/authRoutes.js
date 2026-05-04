// backend/routes/auth.js

const express = require('express');
const router = express.Router();
const { signup, signin } = require('../controllers/authController'); // Controller abhi banayenge

router.post('/signup', signup);
router.post('/signin', signin);

module.exports = router;