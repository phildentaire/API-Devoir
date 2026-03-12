const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const { requireAuth } = require('../middleware/auth');

//get/ - page d'accueil
router.get('/', (req, res) => {
  res.render('index', { title: 'Port de Plaisance Russell' });
});

//get/login
router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('login', { title: 'Connexion' });
});

//post/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error_msg', 'Email ou mot de passe incorrect.');
      return res.redirect('/login');
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      req.flash('error_msg', 'Email ou mot de passe incorrect.');
      return res.redirect('/login');
    }
    req.session.user = { id: user._id, username: user.username, email: user.email };
    
    // Also generate JWT for API usage
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '24h' }
    );
    req.session.token = token;
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Erreur lors de la connexion.');
    res.redirect('/login');
  }
});

//get/logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

//get/dashboard
router.get('/dashboard', requireAuth, async (req, res) => {
  try {
    const today = new Date();
    const reservations = await Reservation.find({
      startDate: { $lte: today },
      endDate: { $gte: today }
    }).sort({ startDate: 1 });

    res.render('dashboard/index', {
      title: 'Tableau de bord',
      reservations,
      today
    });
  } catch (err) {
    console.error(err);
    res.render('dashboard/index', { title: 'Tableau de bord', reservations: [], today: new Date() });
  }
});

//get/docs - API Documentation
router.get('/docs', (req, res) => {
  res.render('docs', { title: 'Documentation API' });
});

module.exports = router;
