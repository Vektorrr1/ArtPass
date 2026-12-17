const express = require('express');
const izlozbe = require('../controllers/izlozbe');

const router = express.Router();

// izložbe mogu da gledaju svi, i bez prijave
router.get('/', izlozbe.sveIzlozbe);

module.exports = router;
