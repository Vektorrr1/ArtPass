// Vrednost iz zahteva vraća kao tekst bez razmaka na početku i na kraju.
// Ako polje nije poslato ili nije tekst, vraća prazan tekst.
function tekst(vrednost) {
  return typeof vrednost === 'string' ? vrednost.trim() : '';
}

// Proverava da li je tekst ispravan datum u obliku GGGG-MM-DD.
function jeDatum(vrednost) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(vrednost)) {
    return false;
  }

  const datum = new Date(vrednost);
  return !isNaN(datum) && datum.toISOString().slice(0, 10) === vrednost;
}

module.exports = { tekst, jeDatum };
