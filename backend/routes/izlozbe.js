const express = require('express');
const izlozbe = require('../controllers/izlozbe');
const fotografije = require('../controllers/fotografije');
const { proveriToken, dozvoliUloge } = require('../middleware/zastita');

const router = express.Router();
const samoAdmin = [proveriToken, dozvoliUloge('admin')];

// izložbe mogu da gledaju svi, i bez prijave
router.get('/', izlozbe.sveIzlozbe);

// izložbe unosi, menja i briše samo administrator
router.post('/', samoAdmin, izlozbe.dodajIzlozbu);
router.put('/:id', samoAdmin, izlozbe.izmeniIzlozbu);
router.delete('/:id', samoAdmin, izlozbe.obrisiIzlozbu);

// fotografija se dodaje izložbi čiji je id u adresi
router.post('/:id/fotografije', samoAdmin, fotografije.dodajFotografiju);

module.exports = router;
