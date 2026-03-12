require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Catway = require('../models/Catway');
const Reservation = require('../models/Reservation');

const catways = require('../catways.json');
const reservations = require('../reservations.json');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/port-russell');
    console.log('✅ MongoDB connecté');

    //effacer collections
    await Catway.deleteMany({});
    await Reservation.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Collections vidées');

    //insérer catways
    await Catway.insertMany(catways);
    console.log(`⚓ ${catways.length} catways importés`);

    //insérer reservations
    await Reservation.insertMany(reservations);
    console.log(`📅 ${reservations.length} réservations importées`);

    //créer admin user
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    await User.create({
      username: 'Admin',
      email: 'admin@port-russell.fr',
      password: 'Admin123!'
    });
    console.log('👤 Utilisateur admin créé: admin@port-russell.fr / Admin123!');

    console.log('\n✅ Seed terminé avec succès!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur seed:', err);
    process.exit(1);
  }
}

seed();
