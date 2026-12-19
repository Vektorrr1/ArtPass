const bcrypt = require('bcryptjs');

// Datum koji je od današnjeg udaljen zadati broj dana, u obliku GGGG-MM-DD.
// Datumi izložbi se računaju od dana unosa, da uvek postoje završene, tekuće i buduće.
function datum(pomerajDana) {
  const d = new Date();
  d.setDate(d.getDate() + pomerajDana);
  const mesec = String(d.getMonth() + 1).padStart(2, '0');
  const dan = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + mesec + '-' + dan;
}

// Redni broj u nizu (počinje od 1) je ujedno i id u bazi.
// Svaki korisnik: ime, email, lozinka, uloga.
const korisnici = [
  ['Vesna Lazić', 'admin@artpass.rs', 'admin123', 'admin'],
  ['Dušan Pavlović', 'kontrolor@artpass.rs', 'kontrolor123', 'kontrolor'],
  ['Milica Đorđević', 'milica@example.com', 'posetilac123', 'posetilac'],
  ['Stefan Ristić', 'stefan@example.com', 'posetilac123', 'posetilac']
];

const galerije = [
  { naziv: 'Galerija Kej', adresa: 'Savsko šetalište 12', grad: 'Beograd' },
  { naziv: 'Atelje Petrovaradin', adresa: 'Tvrđavska 4', grad: 'Novi Sad' },
  { naziv: 'Paviljon Nišava', adresa: 'Obrenovićeva 20', grad: 'Niš' }
];

// Polja od i do su pomeraji u danima u odnosu na dan unosa podataka.
const izlozbe = [
  {
    naziv: 'Boje tišine',
    umetnik: 'Jelena Marković',
    opis:
      'Ciklus apstraktnih slika nastalih tokom dve godine rada u ateljeu na Savi. ' +
      'Velike površine boje i nekoliko jednostavnih oblika pozivaju posetioca da uspori.',
    od: -12,
    do: 20,
    galerija: 1,
    slika: 'boje-tisine',
    fotografije: ['Jutarnja tišina', 'Plavi sat', 'Tragovi']
  },
  {
    naziv: 'Grad u pokretu',
    umetnik: 'Nikola Stanković',
    opis:
      'Crno-bele fotografije gradskih ulica snimane rano ujutru i kasno uveče. ' +
      'Autor beleži raskrsnice, tramvaje i prolaznike u trenutku kada grad menja ritam.',
    od: -5,
    do: 30,
    galerija: 2,
    slika: 'grad-u-pokretu',
    fotografije: ['Raskrsnica', 'Poslednji tramvaj', 'Prolaznici']
  },
  {
    naziv: 'Reka pamti',
    umetnik: 'Ana Jovanović',
    opis:
      'Akvareli rečnih pejzaža juga Srbije. Izložba prati tok reke od izvora do grada, ' +
      'kroz jutarnje magle, stare mostove i vrbe uz obalu.',
    od: 10,
    do: 45,
    galerija: 3,
    slika: 'reka-pamti',
    fotografije: ['Jutro na reci', 'Stari most', 'Vrbe']
  },
  {
    naziv: 'Oblici svetla',
    umetnik: 'Marko Ilić',
    opis:
      'Skulpture i svetlosne instalacije u zamračenom prostoru galerije. ' +
      'Geometrijska tela menjaju izgled zavisno od toga odakle ih svetlo obasjava.',
    od: 25,
    do: 60,
    galerija: 1,
    slika: 'oblici-svetla',
    fotografije: ['Kocka', 'Krug i senka', 'Stubovi']
  },
  {
    naziv: 'Zimski zapisi',
    umetnik: 'Ivana Popović',
    opis:
      'Fotografije planinskih predela snimane tokom tri zime. ' +
      'Prvi sneg, usamljene kolibe i zaleđena jezera prikazani su bez ljudi, u tišini.',
    od: -50,
    do: -8,
    galerija: 2,
    slika: 'zimski-zapisi',
    fotografije: ['Prvi sneg', 'Koliba', 'Zaleđeno jezero']
  }
];

// Karte iz početnih podataka. Korisnik i izložba su redni brojevi iz nizova.
const prijave = [
  { kod: 'AP-8B2D40A6', status: 'iskoriscena', korisnik: 3, izlozba: 5 },
  { kod: 'AP-3F9A1C7E', status: 'vazeca', korisnik: 3, izlozba: 1 },
  { kod: 'AP-5C7E19D3', status: 'vazeca', korisnik: 4, izlozba: 2 }
];

module.exports = {
  async up(queryInterface) {
    const sada = new Date();
    const vreme = { createdAt: sada, updatedAt: sada };

    await queryInterface.bulkInsert(
      'korisnici',
      korisnici.map(([ime, email, lozinka, uloga], i) => ({
        id: i + 1,
        ime,
        email,
        lozinka: bcrypt.hashSync(lozinka, 10),
        uloga,
        ...vreme
      }))
    );

    await queryInterface.bulkInsert(
      'galerije',
      galerije.map((galerija, i) => ({ id: i + 1, ...galerija, ...vreme }))
    );

    await queryInterface.bulkInsert(
      'izlozbe',
      izlozbe.map((izlozba, i) => ({
        id: i + 1,
        naziv: izlozba.naziv,
        umetnik: izlozba.umetnik,
        opis: izlozba.opis,
        datumOd: datum(izlozba.od),
        datumDo: datum(izlozba.do),
        galerijaId: izlozba.galerija,
        ...vreme
      }))
    );

    // slike iz početnih podataka stižu uz aplikaciju, u folderu frontend/public/slike
    const fotografije = [];
    izlozbe.forEach((izlozba, i) => {
      izlozba.fotografije.forEach((naslov, j) => {
        fotografije.push({
          naslov,
          adresa: '/slike/' + izlozba.slika + '-' + (j + 1) + '.svg',
          izlozbaId: i + 1,
          ...vreme
        });
      });
    });
    await queryInterface.bulkInsert('fotografije', fotografije);

    await queryInterface.bulkInsert(
      'prijave',
      prijave.map((prijava) => ({
        kod: prijava.kod,
        status: prijava.status,
        korisnikId: prijava.korisnik,
        izlozbaId: prijava.izlozba,
        ...vreme
      }))
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('prijave', null, {});
    await queryInterface.bulkDelete('fotografije', null, {});
    await queryInterface.bulkDelete('izlozbe', null, {});
    await queryInterface.bulkDelete('galerije', null, {});
    await queryInterface.bulkDelete('korisnici', null, {});
  }
};
