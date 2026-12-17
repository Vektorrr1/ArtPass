const { Izlozba, Galerija, Fotografija } = require('../models');

// Lista izložbi je javna. Uz svaku izložbu stižu njena galerija i fotografije.
// Prve su izložbe koje počinju najkasnije, pa su završene na kraju liste.
async function sveIzlozbe(req, res) {
  const izlozbe = await Izlozba.findAll({
    include: [
      { model: Galerija, as: 'galerija', attributes: ['id', 'naziv', 'adresa', 'grad'] },
      { model: Fotografija, as: 'fotografije', attributes: ['id', 'naslov', 'adresa'] }
    ],
    order: [
      ['datumOd', 'DESC'],
      [{ model: Fotografija, as: 'fotografije' }, 'id', 'ASC']
    ]
  });

  res.json(izlozbe);
}

module.exports = { sveIzlozbe };
