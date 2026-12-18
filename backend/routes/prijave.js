const express = require('express');
const prijave = require('../controllers/prijave');
const { proveriToken, dozvoliUloge } = require('../middleware/zastita');

const router = express.Router();

// posetilac se prijavljuje za dolazak i gleda svoje karte
router.get('/', proveriToken, dozvoliUloge('posetilac'), prijave.mojePrijave);
router.post('/', proveriToken, dozvoliUloge('posetilac'), prijave.napraviPrijavu);

// kontrolor na ulazu proverava kartu po kodu
router.put('/:kod', proveriToken, dozvoliUloge('kontrolor'), prijave.proveriKartu);

module.exports = router;
