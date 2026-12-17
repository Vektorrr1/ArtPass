const jwt = require('jsonwebtoken');

const TAJNA = process.env.JWT_TAJNA || 'artpass-razvojna-tajna';

// Zahtev prolazi samo ako u zaglavlju nosi ispravan token: Authorization: Bearer <token>
function proveriToken(req, res, next) {
  const zaglavlje = req.headers.authorization || '';
  const [vrsta, token] = zaglavlje.split(' ');

  if (vrsta !== 'Bearer' || !token) {
    return res.status(401).json({ poruka: 'Morate biti prijavljeni' });
  }

  try {
    // u tokenu su id i uloga korisnika, pa ih kontroleri čitaju iz req.korisnik
    req.korisnik = jwt.verify(token, TAJNA);
  } catch (err) {
    return res.status(401).json({ poruka: 'Prijava je istekla, prijavite se ponovo' });
  }

  next();
}

// Zahtev prolazi samo ako korisnik ima neku od navedenih uloga, npr. dozvoliUloge('admin')
function dozvoliUloge(...uloge) {
  return (req, res, next) => {
    if (!uloge.includes(req.korisnik.uloga)) {
      return res.status(403).json({ poruka: 'Vaša uloga nema pravo na ovu akciju' });
    }

    next();
  };
}

module.exports = { proveriToken, dozvoliUloge, TAJNA };
