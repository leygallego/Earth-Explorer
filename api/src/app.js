const express = require('express');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const cors = require('cors'); // Importamos cors
const routes = require('./routes/index.js');

require('./db.js');

const server = express();

server.name = 'API';

// Middlewares
server.use(cors()); // Habilita CORS para cualquier origen (en desarrollo está bien)
server.use(express.urlencoded({ extended: true, limit: '50mb' })); // Reemplazo de body-parser
server.use(express.json({ limit: '50mb' })); // Reemplazo de body-parser
server.use(cookieParser());
server.use(morgan('dev'));

// Rutas
server.use('/', routes);

// Manejo de Errores Centralizado
server.use((err, req, res, next) => { 
  const status = err.status || 500;
  const message = err.message || err;
  console.error(err);
  res.status(status).send(message);
});

module.exports = server;