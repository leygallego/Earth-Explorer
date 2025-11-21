const axios = require('axios');
const { Countries } = require('../db');

const loadCountriesToDb = async () => {
  try {
    // 1. Verificamos si ya hay datos
    const count = await Countries.count();
    if (count > 0) {
      console.log('🟢 Base de datos ya poblada.');
      return;
    }

    console.log('🟡 Base de datos vacía. Cargando desde API externa...');

    // 2. URL con filtros (IMPORTANTE: regresamos a usar ?fields)
    // Esto reduce drásticamente el peso de la respuesta y evita el error 400/500
    const apiUrl = "https://restcountries.com/v3.1/all?fields=name,cca3,flags,capital,subregion,region,population,area";
    
    const { data } = await axios.get(apiUrl);

    // 3. Formateo de datos
    const formatted = data.map(c => ({
      id: c.cca3,
      name: c.name?.common || "No name",
      flag: (c.flags && (c.flags.png || c.flags.svg)) || "",
      continent: c.region || "Unknown",
      capital: Array.isArray(c.capital) ? c.capital[0] : (c.capital || "No Capital"),
      subregion: c.subregion || "No Subregion",
      area: c.area || 0,
      population: c.population || 0
    }));

    // 4. Guardado en DB
    await Countries.bulkCreate(formatted);
    console.log('🟢 Países cargados exitosamente en DB');
    
  } catch (error) {
    // Mejoramos el log del error para saber más detalles si falla
    console.error('🔴 Error cargando datos de la API:');
    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      console.error(`Status: ${error.response.status}`);
      console.error(`Data:`, error.response.data);
    } else {
      console.error(error.message);
    }
  }
};

module.exports = loadCountriesToDb;