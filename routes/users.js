const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');

//get/users - liste tous les utilisateurs
router.get('/', requireAuth, async (req, res) => {
  try {
    const users = await User.find({}, '-password').sort({ username: 1 });
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(users);
    }
    res.render('users/index', { title: 'Gestion des utilisateurs', users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//get/users/new - formulaire création
router.get('/new', requireAuth, (req, res) => {
  res.render('users/new', { title: 'Nouvel utilisateur' });
});

//get/users/:email - détails d'un utilisateur
router.get('/:email', requireAuth, async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }, '-password');
    if (!user) {
      req.flash('error_msg', 'Utilisateur non trouvé.');
      return res.redirect('/users');
    }
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(user);
    }
    res.render('users/show', { title: 'Détails utilisateur', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//post/users - créer un utilisateur
router.post('/', requireAuth, async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      req.flash('error_msg', 'Cet email est déjà utilisé.');
      return res.redirect('/users/new');
    }
    const user = new User({ username, email, password });
    await user.save();
    req.flash('success_msg', 'Utilisateur créé avec succès.');
    res.redirect('/users');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/users/new');
  }
});

//get/users/:email/edit - formulaire édition
router.get('/:email/edit', requireAuth, async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }, '-password');
    if (!user) {
      req.flash('error_msg', 'Utilisateur non trouvé.');
      return res.redirect('/users');
    }
    res.render('users/edit', { title: 'Modifier utilisateur', user });
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/users');
  }
});

//put/users/:email - modifier un utilisateur
router.put('/:email', requireAuth, async (req, res) => {
  const { username, email: newEmail, password } = req.body;
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) {
      req.flash('error_msg', 'Utilisateur non trouvé.');
      return res.redirect('/users');
    }
    user.username = username || user.username;
    if (newEmail && newEmail !== user.email) {
      const exists = await User.findOne({ email: newEmail });
      if (exists) {
        req.flash('error_msg', 'Cet email est déjà utilisé.');
        return res.redirect(`/users/${req.params.email}/edit`);
      }
      user.email = newEmail;
    }
    if (password && password.length >= 6) {
      user.password = password;
    }
    await user.save();
    req.flash('success_msg', 'Utilisateur modifié avec succès.');
    res.redirect('/users');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/users');
  }
});

//delete/users/:email - supprimer un utilisateur
router.delete('/:email', requireAuth, async (req, res) => {
  try {
    await User.findOneAndDelete({ email: req.params.email });
    req.flash('success_msg', 'Utilisateur supprimé.');
    res.redirect('/users');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/users');
  }
});

module.exports = router;
