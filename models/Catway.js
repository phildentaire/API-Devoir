const mongoose = require('mongoose');

const CatwaySchema = new mongoose.Schema({
  catwayNumber: {
    type: Number,
    required: [true, 'Le numéro catway est requis'],
    unique: true,
    min: [1, 'Le numéro doit être positif']
  },
  catwayType: {
    type: String,
    required: [true, 'Le type de catway est requis'],
    enum: {
      values: ['long', 'short'],
      message: 'Le type doit être "long" ou "short"'
    }
  },
  catwayState: {
    type: String,
    required: [true, 'L\'état du catway est requis'],
    trim: true,
    maxlength: [500, 'La description ne peut dépasser 500 caractères']
  }
}, { timestamps: true });

module.exports = mongoose.model('Catway', CatwaySchema);
