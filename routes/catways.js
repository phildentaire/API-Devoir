const express = require('express');
const router = express.Router();
const Catway = require('../models/Catway');
const { requireAuth } = require('../middleware/auth');

//get/catways - liste tous les catways
router.get('/', requireAuth, async (req, res) => {
  try {
    const catways = await Catway.find().sort({ catwayNumber: 1 });
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(catways);
    }
    res.render('catways/index', { title: 'Gestion des catways', catways });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//get/catways/new - formulaire création
router.get('/new', requireAuth, (req, res) => {
  res.render('catways/new', { title: 'Nouveau catway' });
});

//get/catways/:id - détails d'un catway
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: req.params.id });
    if (!catway) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(404).json({ message: 'Catway non trouvé' });
      }
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(catway);
    }
    res.render('catways/show', { title: `Catway #${catway.catwayNumber}`, catway });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//post/catways - créer un catway
router.post('/', requireAuth, async (req, res) => {
  const { catwayNumber, catwayType, catwayState } = req.body;
  try {
    const catway = new Catway({ catwayNumber, catwayType, catwayState });
    await catway.save();
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(201).json(catway);
    }
    req.flash('success_msg', `Catway #${catwayNumber} créé avec succès.`);
    res.redirect('/catways');
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(400).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect('/catways/new');
  }
});

//get/catways/:id/edit - formulaire édition
router.get('/:id/edit', requireAuth, async (req, res) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: req.params.id });
    if (!catway) {
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    res.render('catways/edit', { title: `Modifier Catway #${catway.catwayNumber}`, catway });
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/catways');
  }
});

//put/catways/:id - modifier l'état d'un catway (numéro et type non modifiables)
router.put('/:id', requireAuth, async (req, res) => {
  const { catwayState } = req.body;
  try {
    const catway = await Catway.findOneAndUpdate(
      { catwayNumber: req.params.id },
      { catwayState },
      { new: true, runValidators: true }
    );
    if (!catway) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(404).json({ message: 'Catway non trouvé' });
      }
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(catway);
    }
    req.flash('success_msg', `État du catway #${req.params.id} mis à jour.`);
    res.redirect('/catways');
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(400).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect('/catways');
  }
});

//delete/catways/:id - supprimer un catway
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await Catway.findOneAndDelete({ catwayNumber: req.params.id });
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json({ message: 'Catway supprimé' });
    }
    req.flash('success_msg', 'Catway supprimé.');
    res.redirect('/catways');
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(500).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect('/catways');
  }
});

module.exports = router;
