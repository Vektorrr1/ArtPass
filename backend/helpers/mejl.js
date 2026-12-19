const nodemailer = require('nodemailer');
const QRCode = require('qrcode');

let posiljalac = null;

// Ako su u fajlu .env upisani podaci pravog naloga, mejl se šalje preko njega.
// Ako nisu, pravi se probno sanduče na servisu Ethereal: poruka tada ne stiže
// na pravu adresu, nego se otvara preko linka koji se ispiše u terminalu.
async function nadjiPosiljaoca() {
  if (posiljalac) {
    return posiljalac;
  }

  let nalog;

  if (process.env.MEJL_HOST) {
    nalog = {
      host: process.env.MEJL_HOST,
      port: Number(process.env.MEJL_PORT),
      user: process.env.MEJL_KORISNIK,
      pass: process.env.MEJL_LOZINKA
    };
  } else {
    const probni = await nodemailer.createTestAccount();
    nalog = {
      host: probni.smtp.host,
      port: probni.smtp.port,
      user: probni.user,
      pass: probni.pass
    };
  }

  posiljalac = nodemailer.createTransport({
    host: nalog.host,
    port: nalog.port,
    secure: nalog.port === 465,
    auth: { user: nalog.user, pass: nalog.pass },
    // ako server za mejlove nije dostupan, odustaje se posle 10 sekundi
    connectionTimeout: 10000
  });

  return posiljalac;
}

// Datum iz baze (2026-12-15) pretvara u oblik koji se koristi kod nas (15.12.2026.)
function lepDatum(datum) {
  const [godina, mesec, dan] = datum.split('-');
  return dan + '.' + mesec + '.' + godina + '.';
}

// Šalje posetiocu potvrdu prijave. QR kod karte je slika unutar poruke.
async function posaljiPotvrdu(korisnik, izlozba, prijava) {
  const transport = await nadjiPosiljaoca();
  const qrSlika = await QRCode.toDataURL(prijava.kod, { width: 220 });
  const galerija = izlozba.galerija;
  const trajanje = 'od ' + lepDatum(izlozba.datumOd) + ' do ' + lepDatum(izlozba.datumDo);

  const poruka = await transport.sendMail({
    from: 'ArtPass <' + (process.env.MEJL_KORISNIK || 'karte@artpass.example') + '>',
    to: korisnik.email,
    subject: 'Potvrda prijave: ' + izlozba.naziv,
    html: `
      <h2>Prijava je uspešna</h2>
      <p>Poštovani/a ${korisnik.ime}, prijavili ste se za dolazak na izložbu.</p>
      <p>
        <strong>${izlozba.naziv}</strong>, ${izlozba.umetnik}<br>
        ${galerija.naziv}, ${galerija.adresa}, ${galerija.grad}<br>
        Izložba traje ${trajanje}
      </p>
      <p>Kod karte: <strong>${prijava.kod}</strong></p>
      <p><img src="cid:qr-karte" alt="QR kod karte" width="220" height="220"></p>
      <p>Pokažite ovaj QR kod ili kod karte na ulazu u galeriju.</p>
    `,
    attachments: [{ filename: 'karta.png', path: qrSlika, cid: 'qr-karte' }]
  });

  // link postoji samo kada se koristi probno sanduče
  const link = nodemailer.getTestMessageUrl(poruka);
  if (link) {
    console.log('Probni mejl za ' + korisnik.email + ' možete otvoriti na: ' + link);
  }
}

module.exports = { posaljiPotvrdu };
