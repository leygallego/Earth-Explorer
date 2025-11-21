const { Activities, Countries } = require("../db");

async function getActivities(req, res, next) {
  try {
    const activities = await Activities.findAll({
      include: {
        model: Countries,
        attributes: ['id', 'name', 'flag'], // Solo traemos info relevante del país
        through: { attributes: [] }
      }
    });
    return res.json(activities);
  } catch (error) {
    next(error);
  }
}

async function addActivities(req, res, next) {
  try {
    const { name, difficulty, duration, season, countries } = req.body;

    // Validaciones simples pero efectivas
    if (!name || !difficulty || !season) {
      return res.status(400).json({ error: "Faltan campos obligatorios: name, difficulty, season" });
    }

    if (!countries || !Array.isArray(countries) || countries.length === 0) {
      return res.status(400).json({ error: "Debe asignar la actividad al menos a un país (array de IDs)" });
    }

    // Validar Season
    const validSeasons = ['Verano', 'Otoño', 'Invierno', 'Primavera', 'Summer', 'Autumn', 'Winter', 'Spring'];
    if (!validSeasons.includes(season)) {
       return res.status(400).json({ error: "Estación no válida" });
    }

    const newActivity = await Activities.create({
      name,
      difficulty,
      duration,
      season
    });

    // Relacionar con los países. 
    // countries espera un array de IDs ["COL", "ARG"]
    await newActivity.addCountries(countries);

    // Respondemos con la actividad creada
    res.status(201).json({ 
      message: "Actividad creada con éxito", 
      activity: newActivity 
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  getActivities,
  addActivities
};