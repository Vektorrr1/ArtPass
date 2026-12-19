import { useState, useEffect } from 'react';
import { pozovi } from '../zahtevi';
import { naziviStatusa, trajanje } from '../pomocne';
import Kartica from '../components/Kartica';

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

export default MojeKarte;
