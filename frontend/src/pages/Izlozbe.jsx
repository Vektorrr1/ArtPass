import { useState, useEffect } from 'react';
import { pozovi } from '../zahtevi';
import { statusIzlozbe, naziviStatusa, trajanje } from '../pomocne';
import Kartica from '../components/Kartica';
import Dugme from '../components/Dugme';

// slika koja se prikazuje dok izložba nema nijednu fotografiju
const BEZ_FOTOGRAFIJE = '/slike/bez-fotografije.svg';

// Početna stranica: sve izložbe, a za izabranu opis i fotografije.
function Izlozbe() {
  const [izlozbe, setIzlozbe] = useState([]);
  const [izabranaId, setIzabranaId] = useState(null);
  const [redniBroj, setRedniBroj] = useState(0);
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

  const izabrana = izlozbe.find((izlozba) => izlozba.id === izabranaId);

  function otvori(izlozba) {
    setIzabranaId(izlozba.id);
    setRedniBroj(0);
    setGreska('');
    window.scrollTo(0, 0);
  }

  // Listanje fotografija: posle poslednje ponovo dolazi prva, a pre prve poslednja.
  function listaj(korak) {
    const ukupno = izabrana.fotografije.length;
    setRedniBroj((redniBroj + korak + ukupno) % ukupno);
  }

  let detalji = null;

  if (izabrana) {
    const status = statusIzlozbe(izabrana);
    const fotografija = izabrana.fotografije[redniBroj];
    const galerija = izabrana.galerija;

    detalji = (
      <section className="detalji">
        <div className="pregled">
          <img
            className="pregled__slika"
            src={fotografija ? fotografija.adresa : BEZ_FOTOGRAFIJE}
            alt={fotografija ? fotografija.naslov : 'Izložba još nema fotografije'}
          />

          {fotografija && (
            <div className="pregled__traka">
              <Dugme izgled="sporedno" malo naKlik={() => listaj(-1)}>
                Prethodna
              </Dugme>
              <span>
                {fotografija.naslov} ({redniBroj + 1} / {izabrana.fotografije.length})
              </span>
              <Dugme izgled="sporedno" malo naKlik={() => listaj(1)}>
                Sledeća
              </Dugme>
            </div>
          )}
        </div>

        <div className="detalji__opis">
          <span className={'oznaka oznaka--' + status}>{naziviStatusa[status]}</span>
          <h2>{izabrana.naziv}</h2>
          <p className="detalji__umetnik">{izabrana.umetnik}</p>
          <p>{izabrana.opis}</p>
          <p>
            <strong>Gde:</strong> {galerija.naziv}, {galerija.adresa}, {galerija.grad}
          </p>
          <p>
            <strong>Kada:</strong> {trajanje(izabrana)}
          </p>

          <div className="detalji__dugmad">
            <Dugme izgled="sporedno" naKlik={() => setIzabranaId(null)}>
              Zatvori
            </Dugme>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <h1>Izložbe</h1>
      <p className="napomena">
        Izaberite izložbu da biste videli opis i fotografije.
      </p>

      {greska && <p className="poruka poruka--greska">{greska}</p>}

      {detalji}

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
              <p className="kartica__podnaslov">{izlozba.umetnik}</p>
              <p>
                {izlozba.galerija.naziv}, {izlozba.galerija.grad}
              </p>
              <p>{trajanje(izlozba)}</p>
              <div className="kartica__dno">
                <span className={'oznaka oznaka--' + status}>{naziviStatusa[status]}</span>
                <Dugme malo naKlik={() => otvori(izlozba)}>
                  Opis i fotografije
                </Dugme>
              </div>
            </Kartica>
          );
        })}
      </div>
    </div>
  );
}

export default Izlozbe;
