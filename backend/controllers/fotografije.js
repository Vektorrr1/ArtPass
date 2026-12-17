const { Fotografija, Izlozba } = require('../models');
const { tekst } = require('../helpers/unos');

// Dodaje fotografiju izložbi čiji je id u adresi zahteva.
async function dodajFotografiju(req, res) {
  const izlozba = await Izlozba.findByPk(req.params.id);
  if (!izlozba) {
    return res.status(404).json({ poruka: 'Izložba ne postoji' });
  }

  const podaci = req.body || {};
  const naslov = tekst(podaci.naslov);
  const adresa = tekst(podaci.adresa);

  if (!naslov || naslov.length > 255) {
    return res.status(400).json({ poruka: 'Naslov je obavezan, najviše 255 znakova' });
  }

  // adresa je link do slike na internetu
  if (!/^https?:\/\/\S+$/.test(adresa) || adresa.length > 500) {
    return res.status(400).json({ poruka: 'Adresa slike mora biti link koji počinje sa http' });
  }

  const fotografija = await Fotografija.create({ naslov, adresa, izlozbaId: izlozba.id });
  res.status(201).json(fotografija);
}

module.exports = { dodajFotografiju };
