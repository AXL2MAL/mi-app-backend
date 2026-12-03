const mongoose = require('mongoose');

async function conectarDB(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB conectado exitosamente');
}

module.exports = conectarDB;
