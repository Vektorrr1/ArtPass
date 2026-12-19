// Današnji datum u obliku GGGG-MM-DD, istom u kom server šalje datume izložbe.
function danas() {
  const sada = new Date();
  const mesec = String(sada.getMonth() + 1).padStart(2, '0');
  const dan = String(sada.getDate()).padStart(2, '0');
  return sada.getFullYear() + '-' + mesec + '-' + dan;
}

// Status izložbe se ne čuva u bazi, nego se računa iz datuma početka i kraja.
// Datumi u obliku GGGG-MM-DD mogu da se porede kao običan tekst.
export function statusIzlozbe(izlozba) {
  const danasnji = danas();

  if (danasnji < izlozba.datumOd) {
    return 'predstoji';
  }

  if (danasnji > izlozba.datumDo) {
    return 'zavrsena';
  }

  return 'u-toku';
}

// Nazivi koji se prikazuju korisniku. Ključevi su vrednosti iz koda i iz baze.
export const naziviStatusa = {
  predstoji: 'Predstoji',
  'u-toku': 'U toku',
  zavrsena: 'Završena',
  vazeca: 'Važeća',
  iskoriscena: 'Iskorišćena'
};

// Datum iz baze (2026-12-15) pretvara u oblik koji se koristi kod nas (15.12.2026.)
export function lepDatum(datum) {
  const [godina, mesec, dan] = datum.split('-');
  return dan + '.' + mesec + '.' + godina + '.';
}

// Trajanje izložbe, npr. 03.12.2026. – 04.01.2027.
export function trajanje(izlozba) {
  return lepDatum(izlozba.datumOd) + ' – ' + lepDatum(izlozba.datumDo);
}
