const express = require('express');
const auth = require('../controllers/auth');
const { proveriToken } = require('../middleware/zastita');

const router = express.Router();

router.post('/registracija', auth.registracija);
router.post('/prijava', auth.prijava);
router.post('/odjava', proveriToken, auth.odjava);

module.exports = router;
