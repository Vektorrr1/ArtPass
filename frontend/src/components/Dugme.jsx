// Dugme sa tri izgleda: glavno, sporedno i opasno (za brisanje).
// Tekst dugmeta se piše između oznaka komponente.
function Dugme({ children, naKlik, izgled = 'glavno', tip = 'button', malo = false }) {
  let klase = 'dugme dugme--' + izgled;

  if (malo) {
    klase += ' dugme--malo';
  }

  return (
    <button type={tip} className={klase} onClick={naKlik}>
      {children}
    </button>
  );
}

export default Dugme;
