const { Izlozba, Galerija } = require('../models');

// Lista izložbi je javna. Uz svaku izložbu stiže njena galerija.
// Prve su izložbe koje počinju najkasnije, pa su završene na kraju liste.
async function sveIzlozbe(req, res) {
  const izlozbe = await Izlozba.findAll({
    include: [
      { model: Galerija, as: 'galerija', attributes: ['id', 'naziv', 'adresa', 'grad'] }
    ],
    order: [['datumOd', 'DESC']]
  });

  res.json(izlozbe);
}

module.exports = { sveIzlozbe };
