const jwt = require('jsonwebtoken');
const { users } = require('../config/database');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      message: 'Access token required' 
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production', (err, user) => {
    if (err) {
      return res.status(403).json({ 
        message: 'Invalid or expired token' 
      });
    }

    // Find user in database
    const foundUser = users.find(u => u.id === user.id);
    if (!foundUser) {
      return res.status(403).json({ 
        message: 'User not found' 
      });
    }

    req.user = foundUser;
    next();
  });
};

module.exports = {
  authenticateToken
};
