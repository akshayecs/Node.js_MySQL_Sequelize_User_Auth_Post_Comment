const { verifyToken } = require('../utils/jwt.util');
const db = require('../../models/index');

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization token missing' });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload || !payload.id) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    // attach user to request (optional: fetch user from DB)
    const user = await db.User.findByPk(payload.id);
    if (!user) return res.status(401).json({ message: 'User not found' });

    req.user = { id: user.id, email: user.email, name: user.name };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Authentication failed', error: err.message });
  }
}

module.exports = authMiddleware;
