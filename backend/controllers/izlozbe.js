const { Izlozba, Galerija, Fotografija, Prijava } = require('../models');
const { tekst, jeDatum } = require('../helpers/unos');

// Iz zahteva uzima samo polja izložbe.
function procitajIzlozbu(podaci) {
  return {
    naziv: tekst(podaci.naziv),
    umetnik: tekst(podaci.umetnik),
    opis: tekst(podaci.opis),
    datumOd: tekst(podaci.datumOd),
    datumDo: tekst(podaci.datumDo),
    galerijaId: Number(podaci.galerijaId)
  };
}

// Vraća poruku o grešci, ili null ako su podaci izložbe ispravni.
async function proveriIzlozbu(izlozba) {
  if (!izlozba.naziv || !izlozba.umetnik || !izlozba.opis) {
    return 'Naziv, umetnik i opis su obavezni';
  }

  if (izlozba.naziv.length > 255 || izlozba.umetnik.length > 255) {
    return 'Naziv i umetnik mogu imati najviše 255 znakova';
  }

  if (izlozba.opis.length > 5000) {
    return 'Opis može imati najviše 5000 znakova';
  }

  if (!jeDatum(izlozba.datumOd) || !jeDatum(izlozba.datumDo)) {
    return 'Unesite datum početka i datum kraja izložbe';
  }

  if (izlozba.datumOd > izlozba.datumDo) {
    return 'Datum kraja ne može biti pre datuma početka';
  }

  if (!Number.isInteger(izlozba.galerijaId) || izlozba.galerijaId < 1) {
    return 'Izaberite galeriju';
  }

  const galerija = await Galerija.findByPk(izlozba.galerijaId);
  if (!galerija) {
    return 'Izabrana galerija ne postoji';
  }

  return null;
}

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

async function dodajIzlozbu(req, res) {
  const podaci = procitajIzlozbu(req.body || {});

  const greska = await proveriIzlozbu(podaci);
  if (greska) {
    return res.status(400).json({ poruka: greska });
  }

  const izlozba = await Izlozba.create(podaci);
  res.status(201).json(izlozba);
}

async function izmeniIzlozbu(req, res) {
  const izlozba = await Izlozba.findByPk(req.params.id);
  if (!izlozba) {
    return res.status(404).json({ poruka: 'Izložba ne postoji' });
  }

  const podaci = procitajIzlozbu(req.body || {});

  const greska = await proveriIzlozbu(podaci);
  if (greska) {
    return res.status(400).json({ poruka: greska });
  }

  await izlozba.update(podaci);
  res.json(izlozba);
}

async function obrisiIzlozbu(req, res) {
  const izlozba = await Izlozba.findByPk(req.params.id);
  if (!izlozba) {
    return res.status(404).json({ poruka: 'Izložba ne postoji' });
  }

  // izložba za koju su posetioci već dobili karte ostaje u bazi
  const brojPrijava = await Prijava.count({ where: { izlozbaId: izlozba.id } });
  if (brojPrijava > 0) {
    return res.status(409).json({ poruka: 'Izložba ima prijave, pa ne može da se obriše' });
  }

  // fotografije izložbe baza briše zajedno sa njom
  await izlozba.destroy();
  res.json({ poruka: 'Izložba je obrisana' });
}

module.exports = { sveIzlozbe, dodajIzlozbu, izmeniIzlozbu, obrisiIzlozbu };
