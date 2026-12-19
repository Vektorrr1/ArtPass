const crypto = require('crypto');
const QRCode = require('qrcode');
const { Prijava, Izlozba, Galerija, Korisnik } = require('../models');
const { posaljiPotvrdu } = require('../helpers/mejl');
const { tekst, danas } = require('../helpers/unos');

// Kod karte, npr. AP-7F3A9C1B. Isti kod se upisuje u QR kod.
function noviKod() {
  return 'AP-' + crypto.randomBytes(4).toString('hex').toUpperCase();
}

// Posetilac dobija svoje karte. Uz svaku se šalje QR kod kao slika.
async function mojePrijave(req, res) {
  const prijave = await Prijava.findAll({
    where: { korisnikId: req.korisnik.id },
    include: [
      {
        model: Izlozba,
        as: 'izlozba',
        attributes: ['id', 'naziv', 'umetnik', 'datumOd', 'datumDo'],
        include: [{ model: Galerija, as: 'galerija', attributes: ['naziv', 'adresa', 'grad'] }]
      }
    ],
    order: [['id', 'DESC']]
  });

  const karte = [];
  for (const prijava of prijave) {
    const qr = await QRCode.toDataURL(prijava.kod, { width: 220 });
    karte.push({ ...prijava.toJSON(), qr });
  }

  res.json(karte);
}

// Prijava za dolazak: pravi se karta, a posetiocu se šalje mejl sa potvrdom i QR kodom.
async function napraviPrijavu(req, res) {
  const podaci = req.body || {};

  const korisnik = await Korisnik.findByPk(req.korisnik.id);
  if (!korisnik) {
    return res.status(401).json({ poruka: 'Nalog više ne postoji, prijavite se ponovo' });
  }

  const izlozba = await Izlozba.findByPk(Number(podaci.izlozbaId) || 0, {
    include: [{ model: Galerija, as: 'galerija' }]
  });
  if (!izlozba) {
    return res.status(404).json({ poruka: 'Izložba ne postoji' });
  }

  if (izlozba.datumDo < danas()) {
    return res.status(400).json({ poruka: 'Izložba je završena, pa prijava više nije moguća' });
  }

  const postojeca = await Prijava.findOne({
    where: { korisnikId: korisnik.id, izlozbaId: izlozba.id }
  });
  if (postojeca) {
    return res.status(409).json({ poruka: 'Već ste prijavljeni za ovu izložbu' });
  }

  const prijava = await Prijava.create({
    kod: noviKod(),
    korisnikId: korisnik.id,
    izlozbaId: izlozba.id
  });

  // ako slanje mejla ne uspe, prijava ostaje sačuvana, a karta se vidi u aplikaciji
  let mejlPoslat = true;
  try {
    await posaljiPotvrdu(korisnik, izlozba, prijava);
  } catch (err) {
    mejlPoslat = false;
    console.error('Mejl sa potvrdom nije poslat: ' + err.message);
  }

  res.status(201).json({ ...prijava.toJSON(), mejlPoslat });
}

// Kontrolor na ulazu unosi kod karte. Važeća karta se označava kao iskorišćena.
async function proveriKartu(req, res) {
  const kod = tekst(req.params.kod).toUpperCase();

  const prijava = await Prijava.findOne({
    where: { kod },
    include: [
      { model: Korisnik, as: 'posetilac', attributes: ['ime'] },
      { model: Izlozba, as: 'izlozba', attributes: ['naziv'] }
    ]
  });
  if (!prijava) {
    return res.status(404).json({ poruka: 'Karta sa ovim kodom ne postoji' });
  }

  if (prijava.status === 'iskoriscena') {
    return res.status(409).json({ poruka: 'Karta je već iskorišćena' });
  }

  await prijava.update({ status: 'iskoriscena' });

  res.json({
    poruka: 'Karta je važeća, ulaz je odobren',
    posetilac: prijava.posetilac.ime,
    izlozba: prijava.izlozba.naziv
  });
}

module.exports = { mojePrijave, napraviPrijavu, proveriKartu };
