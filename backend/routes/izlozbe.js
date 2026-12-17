const express = require('express');
const izlozbe = require('../controllers/izlozbe');
const fotografije = require('../controllers/fotografije');
const { proveriToken, dozvoliUloge } = require('../middleware/zastita');

const router = express.Router();
const samoAdmin = [proveriToken, dozvoliUloge('admin')];

// izložbe mogu da gledaju svi, i bez prijave
router.get('/', izlozbe.sveIzlozbe);

// fotografija se dodaje izložbi čiji je id u adresi
router.post('/:id/fotografije', samoAdmin, fotografije.dodajFotografiju);

module.exports = router;
