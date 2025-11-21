const { Countries, Activities } = require('../db');
const { Op } = require('sequelize');

// Unificamos getCountries y searchCountry. 
// Si hay query param 'name', busca. Si no, trae todos.
async function getCountries(req, res, next) {
  try {
    const { name } = req.query;
    let options = {
      include: {
        model: Activities,
        attributes: ['name', 'difficulty', 'duration', 'season'], // Traemos solo lo necesario
        through: { attributes: [] } // Para no traer la tabla de unión "activities_country" sucia
      }
    };

    // Si enviaron un nombre por query parameter (?name=colombia)
    if (name) {
      options.where = {
        name: {
          [Op.iLike]: `%${name}%` // iLike es insensible a mayúsculas/minúsculas (Solo Postgres)
        }
      };
    }

    const result = await Countries.findAll(options);

    if (name && result.length === 0) {
      return res.status(404).json({ message: `No se encontraron países con el nombre: ${name}` });
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getCountryByID(req, res, next) {
  try {
    const { id } = req.params;
    // El ID en tu DB es el código de 3 letras (CCA3), ej: COL, ARG.
    
    const country = await Countries.findByPk(id.toUpperCase(), {
      include: {
        model: Activities,
        attributes: ['name', 'difficulty', 'duration', 'season'],
        through: { attributes: [] }
      }
    });

    if (!country) return res.status(404).json({ error: "Country not found" });

    res.json(country);
  } catch (error) {
    next(error);
  }
}

// Esta función es opcional, pero si quieres mantener la funcionalidad de crear países manualmente
async function addCountry(req, res, next) {
  try {
    const { id, name, flag, continent, capital, subregion, area, population } = req.body;
    
    // Validación básica
    if (!id || !name || !continent || !flag) {
      return res.status(400).json({ error: "Faltan datos obligatorios (id, name, flag, continent)" });
    }

    const newCountry = await Countries.create({
      id: id.toUpperCase(), // Aseguramos que el ID se guarde en mayúsculas
      name, flag, continent, capital, subregion, area, population
    });

    res.status(201).json(newCountry);
  } catch (err) {
    // Manejo de error de llave duplicada (SequelizeUniqueConstraintError)
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: "El país con ese ID ya existe." });
    }
    next(err);
  }
}

module.exports = {
  getCountries,
  getCountryByID,
  addCountry
};