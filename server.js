require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const conectarDB = require('./src/config/database');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  if (process.env.MONGODB_URI && !connected) {
    return res.status(503).json({ mensaje: 'MongoDB sin conexión' });
  }
  res.json({ mensaje: connected ? 'API funcionando y conectada a MongoDB' : 'API funcionando' });
});

async function start() {
  if (process.env.MONGODB_URI) await conectarDB(process.env.MONGODB_URI);
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log('Servidor corriendo en el puerto ' + port));
}
if (require.main === module) {
  start().catch(() => {
    console.error('Error al conectar MongoDB. Revisa MONGODB_URI y el acceso de red.');
    process.exitCode = 1;
  });
}
module.exports = app;
