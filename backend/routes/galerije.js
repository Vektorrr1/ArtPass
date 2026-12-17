const express = require('express');
const galerije = require('../controllers/galerije');

const router = express.Router();

router.get('/', galerije.sveGalerije);

module.exports = router;
