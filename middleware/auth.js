const jwt = require('jsonwebtoken');

//middleware pour session-based auth (pages web)
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  req.flash('error_msg', 'Veuillez vous connecter pour accéder à cette page.');
  res.redirect('/login');
};

//middleware pour JWT-based auth (api)
const requireJWT = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token manquant, accès refusé' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Token invalide' });
  }
};

module.exports = { requireAuth, requireJWT };
