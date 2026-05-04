// backend/middleware/auth.js

const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Header se token lein
  const token = req.header('x-auth-token');

  // Check karein ki token hai ya nahi
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // Token ko verify karein
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next(); // Agar sab theek hai, to agle function par jaayein
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};