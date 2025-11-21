const { Router } = require('express');
const { getActivities, addActivities } = require('../controllers/activitiesController');
const router = Router();


router.get("/", getActivities);
router.post("/", addActivities);


module.exports = router;