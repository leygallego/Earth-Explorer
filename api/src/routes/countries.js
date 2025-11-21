const { Router } = require('express');
const { getCountries, getCountryByID, addCountry } = require('../controllers/countryController');
const router = Router();

// GET /countries?name=...   -> Busca por nombre
// GET /countries            -> Trae todos
router.get("/", getCountries);

// GET /countries/id (ej: /countries/COL)
// Importante: quitamos el "/one/" para hacerlo más RESTful. 
// Antes: /countries/one/COL -> Ahora: /countries/COL
// (Ojo: Si cambias esto, tendrás que actualizar el frontend en la siguiente fase. 
// Si prefieres no romper nada aún, deja "/one/:id")
router.get("/:id", getCountryByID); 

router.post("/", addCountry);

module.exports = router;