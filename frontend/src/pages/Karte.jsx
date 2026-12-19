import { useState, useEffect } from 'react';
import { pozovi } from '../zahtevi';
import { naziviStatusa, trajanje } from '../pomocne';
import Kartica from '../components/Kartica';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Posetilac ovde vidi svoje karte. QR kod svake karte stiže sa servera kao slika.
function MojeKarte() {
  const [karte, setKarte] = useState([]);
  const [ucitano, setUcitano] = useState(false);
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitajKarte() {
      try {
        const podaci = await pozovi('GET', '/prijave');
        setKarte(podaci);
        setUcitano(true);
      } catch (err) {
        setGreska(err.message);
      }
    }

    ucitajKarte();
  }, []);

  return (
    <div className="karte">
      <h1>Moje karte</h1>
      <p className="napomena">Na ulazu u galeriju pokažite QR kod ili kod karte.</p>

      {greska && <p className="poruka poruka--greska">{greska}</p>}
      {ucitano && karte.length === 0 && (
        <p>Još nemate karte. Prijavite dolazak na stranici Izložbe.</p>
      )}

      <div className="mreza">
        {karte.map((karta) => {
          const galerija = karta.izlozba.galerija;

          return (
            <Kartica
              key={karta.id}
              slika={karta.qr}
              opisSlike={'QR kod karte ' + karta.kod}
              naslov={karta.izlozba.naziv}
            >
              <div className="kartica__kod">{karta.kod}</div>
              <p>
                {galerija.naziv}, {galerija.adresa}, {galerija.grad}
              </p>
              <p>{trajanje(karta.izlozba)}</p>
              <div className="kartica__dno">
                <span className={'oznaka oznaka--' + karta.status}>
                  {naziviStatusa[karta.status]}
                </span>
              </div>
            </Kartica>
          );
        })}
      </div>
    </div>
  );
}

// Kontrolor ovde unosi kod sa karte i odmah vidi da li posetilac može da uđe.
function ProveraKarte() {
  const [kod, setKod] = useState('');
  const [rezultat, setRezultat] = useState(null);

  async function proveri(e) {
    e.preventDefault();

    if (!kod.trim()) {
      return;
    }

    try {
      const odgovor = await pozovi('PUT', '/prijave/' + encodeURIComponent(kod.trim()));
      const opis = odgovor.posetilac + ', izložba ' + odgovor.izlozba;
      setRezultat({ ispravna: true, tekst: odgovor.poruka + ' (' + opis + ')' });
      setKod('');
    } catch (err) {
      setRezultat({ ispravna: false, tekst: err.message });
    }
  }

  return (
    <div className="uski-panel">
      <h1>Provera karte</h1>
      <p className="napomena">Unesite kod koji piše na karti posetioca, ispod QR koda.</p>

      <form onSubmit={proveri}>
        <Polje natpis="Kod karte" vrednost={kod} naPromenu={setKod} primer="AP-XXXXXXXX" />
        <Dugme tip="submit">Proveri kartu</Dugme>
      </form>

      {rezultat && (
        <p className={rezultat.ispravna ? 'poruka poruka--uspeh' : 'poruka poruka--greska'}>
          {rezultat.tekst}
        </p>
      )}
    </div>
  );
}

// Stranica Karte: posetilac vidi svoje karte, a kontrolor formu za proveru karte.
function Karte({ korisnik }) {
  if (korisnik.uloga === 'kontrolor') {
    return <ProveraKarte />;
  }

  return <MojeKarte />;
}

export default Karte;
