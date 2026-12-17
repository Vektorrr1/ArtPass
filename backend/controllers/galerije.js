const { Galerija } = require('../models');

// Spisak galerija služi za izbor mesta održavanja kada se unosi izložba.
async function sveGalerije(req, res) {
  const galerije = await Galerija.findAll({
    attributes: ['id', 'naziv', 'adresa', 'grad'],
    order: [['naziv', 'ASC']]
  });

  res.json(galerije);
}

module.exports = { sveGalerije };
