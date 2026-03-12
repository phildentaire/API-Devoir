const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  catwayNumber: {
    type: Number,
    required: [true, 'Le numéro de catway est requis'],
    min: [1, 'Le numéro doit être positif']
  },
  clientName: {
    type: String,
    required: [true, 'Le nom du client est requis'],
    trim: true,
    minlength: [2, 'Le nom doit contenir au moins 2 caractères'],
    maxlength: [100, 'Le nom ne peut dépasser 100 caractères']
  },
  boatName: {
    type: String,
    required: [true, 'Le nom du bateau est requis'],
    trim: true,
    minlength: [1, 'Le nom du bateau doit contenir au moins 1 caractère'],
    maxlength: [100, 'Le nom du bateau ne peut dépasser 100 caractères']
  },
  startDate: {
    type: Date,
    required: [true, 'La date de début est requise']
  },
  endDate: {
    type: Date,
    required: [true, 'La date de fin est requise']
  }
}, { timestamps: true });

// Validate endDate > startDate
ReservationSchema.pre('save', function (next) {
  if (this.endDate <= this.startDate) {
    return next(new Error('La date de fin doit être postérieure à la date de début'));
  }
  next();
});

module.exports = mongoose.model('Reservation', ReservationSchema);
