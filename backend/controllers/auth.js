const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Korisnik } = require('../models');
const { TAJNA } = require('../middleware/zastita');
const { tekst } = require('../helpers/unos');

// Podaci o korisniku koji se šalju pregledaču. Lozinka se nikada ne šalje.
function bezLozinke(korisnik) {
  return { id: korisnik.id, ime: korisnik.ime, email: korisnik.email, uloga: korisnik.uloga };
}

async function registracija(req, res) {
  const podaci = req.body || {};
  const ime = tekst(podaci.ime);
  const email = tekst(podaci.email).toLowerCase();
  const lozinka = typeof podaci.lozinka === 'string' ? podaci.lozinka : '';

  if (!ime || !email || !lozinka) {
    return res.status(400).json({ poruka: 'Ime, email i lozinka su obavezni' });
  }

  // ime se ispisuje u mejlu sa potvrdom, pa ne sme da sadrži HTML oznake
  if (ime.length > 100 || /[<>]/.test(ime)) {
    return res.status(400).json({ poruka: 'Ime može imati do 100 znakova, bez znakova < i >' });
  }

  if (email.length > 255 || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ poruka: 'Email adresa nije ispravna' });
  }

  if (lozinka.length < 6 || lozinka.length > 72) {
    return res.status(400).json({ poruka: 'Lozinka mora imati od 6 do 72 znaka' });
  }

  const postojeci = await Korisnik.findOne({ where: { email } });
  if (postojeci) {
    return res.status(409).json({ poruka: 'Nalog sa ovom email adresom već postoji' });
  }

  // lozinka se čuva kao heš, a novi nalog uvek dobija ulogu posetioca
  const hes = await bcrypt.hash(lozinka, 10);
  const korisnik = await Korisnik.create({ ime, email, lozinka: hes, uloga: 'posetilac' });

  res.status(201).json(bezLozinke(korisnik));
}

async function prijava(req, res) {
  const podaci = req.body || {};
  const email = tekst(podaci.email).toLowerCase();
  const lozinka = typeof podaci.lozinka === 'string' ? podaci.lozinka : '';

  if (!email || !lozinka) {
    return res.status(400).json({ poruka: 'Unesite email i lozinku' });
  }

  const korisnik = await Korisnik.findOne({ where: { email } });
  const tacnaLozinka = korisnik ? await bcrypt.compare(lozinka, korisnik.lozinka) : false;

  if (!tacnaLozinka) {
    return res.status(401).json({ poruka: 'Pogrešan email ili lozinka' });
  }

  // u token se upisuju id i uloga, a token važi jedan dan
  const sadrzaj = { id: korisnik.id, uloga: korisnik.uloga };
  const token = jwt.sign(sadrzaj, TAJNA, { expiresIn: '1d' });

  res.json({ token, korisnik: bezLozinke(korisnik) });
}

// Server ne čuva tokene, pa se odjava završava brisanjem tokena u pregledaču.
function odjava(req, res) {
  res.json({ poruka: 'Odjavljeni ste' });
}

module.exports = { registracija, prijava, odjava };
