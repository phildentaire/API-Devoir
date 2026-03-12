const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const Catway = require('../models/Catway');
const { requireAuth } = require('../middleware/auth');

//get/catways/:id/reservations - liste toutes les réservations d'un catway
router.get('/:id/reservations', requireAuth, async (req, res) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: req.params.id });
    if (!catway) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(404).json({ message: 'Catway non trouvé' });
      }
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    const reservations = await Reservation.find({ catwayNumber: req.params.id }).sort({ startDate: -1 });
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(reservations);
    }
    res.render('reservations/index', {
      title: `Réservations - Catway #${req.params.id}`,
      reservations,
      catway,
      catwayId: req.params.id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//get/catways/:id/reservations/new - formulaire création
router.get('/:id/reservations/new', requireAuth, async (req, res) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: req.params.id });
    if (!catway) {
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    res.render('reservations/new', {
      title: 'Nouvelle réservation',
      catway,
      catwayId: req.params.id
    });
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/catways');
  }
});

//get/catways/:id/reservations/:idReservation - détails d'une réservation
router.get('/:id/reservations/:idReservation', requireAuth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.idReservation);
    if (!reservation || reservation.catwayNumber != req.params.id) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(404).json({ message: 'Réservation non trouvée' });
      }
      req.flash('error_msg', 'Réservation non trouvée.');
      return res.redirect(`/catways/${req.params.id}/reservations`);
    }
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(reservation);
    }
    res.render('reservations/show', {
      title: 'Détails réservation',
      reservation,
      catwayId: req.params.id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//post/catways/:id/reservations - créer une réservation
router.post('/:id/reservations', requireAuth, async (req, res) => {
  const { clientName, boatName, startDate, endDate } = req.body;
  try {
    const catway = await Catway.findOne({ catwayNumber: req.params.id });
    if (!catway) {
      req.flash('error_msg', 'Catway non trouvé.');
      return res.redirect('/catways');
    }
    const reservation = new Reservation({
      catwayNumber: req.params.id,
      clientName,
      boatName,
      startDate,
      endDate
    });
    await reservation.save();
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(201).json(reservation);
    }
    req.flash('success_msg', 'Réservation créée avec succès.');
    res.redirect(`/catways/${req.params.id}/reservations`);
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(400).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect(`/catways/${req.params.id}/reservations/new`);
  }
});

//get/catways/:id/reservations/:idReservation/edit
router.get('/:id/reservations/:idReservation/edit', requireAuth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.idReservation);
    if (!reservation) {
      req.flash('error_msg', 'Réservation non trouvée.');
      return res.redirect(`/catways/${req.params.id}/reservations`);
    }
    res.render('reservations/edit', {
      title: 'Modifier réservation',
      reservation,
      catwayId: req.params.id
    });
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect(`/catways/${req.params.id}/reservations`);
  }
});

//put/catways/:id/reservations/:idReservation - modifier une réservation
router.put('/:id/reservations/:idReservation', requireAuth, async (req, res) => {
  const { clientName, boatName, startDate, endDate } = req.body;
  try {
    const reservation = await Reservation.findById(req.params.idReservation);
    if (!reservation || reservation.catwayNumber != req.params.id) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(404).json({ message: 'Réservation non trouvée' });
      }
      req.flash('error_msg', 'Réservation non trouvée.');
      return res.redirect(`/catways/${req.params.id}/reservations`);
    }
    reservation.clientName = clientName || reservation.clientName;
    reservation.boatName = boatName || reservation.boatName;
    reservation.startDate = startDate || reservation.startDate;
    reservation.endDate = endDate || reservation.endDate;
    await reservation.save();
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json(reservation);
    }
    req.flash('success_msg', 'Réservation modifiée avec succès.');
    res.redirect(`/catways/${req.params.id}/reservations`);
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(400).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect(`/catways/${req.params.id}/reservations`);
  }
});

//delete/catways/:id/reservations/:idReservation
router.delete('/:id/reservations/:idReservation', requireAuth, async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.idReservation);
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.json({ message: 'Réservation supprimée' });
    }
    req.flash('success_msg', 'Réservation supprimée.');
    res.redirect(`/catways/${req.params.id}/reservations`);
  } catch (err) {
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(500).json({ message: err.message });
    }
    req.flash('error_msg', err.message);
    res.redirect(`/catways/${req.params.id}/reservations`);
  }
});

module.exports = router;
