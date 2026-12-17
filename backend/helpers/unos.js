// Vrednost iz zahteva vraća kao tekst bez razmaka na početku i na kraju.
// Ako polje nije poslato ili nije tekst, vraća prazan tekst.
function tekst(vrednost) {
  return typeof vrednost === 'string' ? vrednost.trim() : '';
}

module.exports = { tekst };
