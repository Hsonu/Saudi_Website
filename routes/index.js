const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

router.get('/', homeController.getHome);
router.get('/partners', homeController.getPartners);
router.get('/clients', homeController.getClients);
router.get('/team', homeController.getTeam);
router.get('/privacy', homeController.getPrivacy);
router.get('/terms', homeController.getTerms);

module.exports = router;
