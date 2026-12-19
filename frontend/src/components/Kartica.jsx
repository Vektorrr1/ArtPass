// Kartica sa slikom, naslovom i sadržajem koji se piše između oznaka komponente.
// Na stranici Izložbe prikazuje izložbu, a na stranici Karte kartu sa QR kodom.
function Kartica({ slika, opisSlike, naslov, children }) {
  return (
    <article className="kartica">
      <img className="kartica__slika" src={slika} alt={opisSlike} />
      <div className="kartica__telo">
        <h3 className="kartica__naslov">{naslov}</h3>
        {children}
      </div>
    </article>
  );
}

export default Kartica;
