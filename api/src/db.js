require('dotenv').config();
const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');

// Importamos las definiciones de modelos explícitamente
const modelCountry = require('./models/Countries');
const modelActivity = require('./models/Activities');

const {
  DB_USER, DB_PASSWORD, DB_HOST,
} = process.env;

// Configuración más limpia
const sequelize = new Sequelize(`postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/countries`, {
  logging: false, 
  native: false, 
});

// Inicializamos los modelos
modelCountry(sequelize);
modelActivity(sequelize);

// Destructuring de los modelos para crear relaciones
const { Countries, Activities } = sequelize.models;

// Relaciones
Countries.belongsToMany(Activities, { through: "activities_country" });
Activities.belongsToMany(Countries, { through: "activities_country" });

module.exports = {
  ...sequelize.models, 
  conn: sequelize, 
};