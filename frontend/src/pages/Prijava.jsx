import { useState } from 'react';
import { pozovi } from '../zahtevi';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Ista stranica služi za prijavu i za pravljenje novog naloga.
// Unos proverava server, a stranica prikazuje poruku koju on vrati.
function Prijava({ posleUspeha }) {
  const [noviNalog, setNoviNalog] = useState(false);
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  function promeniRezim() {
    setNoviNalog(!noviNalog);
    setPoruka('');
    setGreska('');
  }

  async function posalji(e) {
    e.preventDefault();
    setPoruka('');
    setGreska('');

    try {
      if (noviNalog) {
        await pozovi('POST', '/auth/registracija', { ime, email, lozinka });
        setNoviNalog(false);
        setLozinka('');
        setPoruka('Nalog je napravljen. Sada možete da se prijavite.');
      } else {
        const odgovor = await pozovi('POST', '/auth/prijava', { email, lozinka });
        posleUspeha(odgovor);
      }
    } catch (err) {
      setGreska(err.message);
    }
  }

  return (
    <div className="uski-panel">
      <h1>{noviNalog ? 'Novi nalog' : 'Prijava'}</h1>

      {poruka && <p className="poruka poruka--uspeh">{poruka}</p>}
      {greska && <p className="poruka poruka--greska">{greska}</p>}

      <form onSubmit={posalji}>
        {noviNalog && <Polje natpis="Ime i prezime" vrednost={ime} naPromenu={setIme} />}
        <Polje
          natpis="Email"
          tip="email"
          vrednost={email}
          naPromenu={setEmail}
          primer="ime@primer.rs"
        />
        <Polje natpis="Lozinka" tip="password" vrednost={lozinka} naPromenu={setLozinka} />

        <Dugme tip="submit">{noviNalog ? 'Napravi nalog' : 'Prijavi se'}</Dugme>
      </form>

      <p className="napomena">
        {noviNalog ? 'Već imate nalog?' : 'Nemate nalog?'}{' '}
        <button type="button" className="link" onClick={promeniRezim}>
          {noviNalog ? 'Prijavite se' : 'Napravite nalog'}
        </button>
      </p>
    </div>
  );
}

export default Prijava;
