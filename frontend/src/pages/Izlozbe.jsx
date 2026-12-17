import { useState, useEffect } from 'react';
import { pozovi } from '../zahtevi';
import { statusIzlozbe, naziviStatusa, trajanje } from '../pomocne';
import Kartica from '../components/Kartica';

// slika koja se prikazuje dok izložba nema nijednu fotografiju
const BEZ_FOTOGRAFIJE = '/slike/bez-fotografije.svg';

// Početna stranica: sve izložbe koje su unete.
function Izlozbe() {
  const [izlozbe, setIzlozbe] = useState([]);
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitajIzlozbe() {
      try {
        const podaci = await pozovi('GET', '/izlozbe');
        setIzlozbe(podaci);
      } catch (err) {
        setGreska(err.message);
      }
    }

    ucitajIzlozbe();
  }, []);

  return (
    <div>
      <h1>Izložbe</h1>

      {greska && <p className="poruka poruka--greska">{greska}</p>}

      <div className="mreza">
        {izlozbe.map((izlozba) => {
          const status = statusIzlozbe(izlozba);
          const naslovna = izlozba.fotografije[0];

          return (
            <Kartica
              key={izlozba.id}
              slika={naslovna ? naslovna.adresa : BEZ_FOTOGRAFIJE}
              opisSlike={izlozba.naziv}
              naslov={izlozba.naziv}
            >
              <p>
                {izlozba.galerija.naziv}, {izlozba.galerija.grad}
              </p>
              <p>{trajanje(izlozba)}</p>
              <div className="kartica__dno">
                <span className={'oznaka oznaka--' + status}>{naziviStatusa[status]}</span>
              </div>
            </Kartica>
          );
        })}
      </div>
    </div>
  );
}

export default Izlozbe;
