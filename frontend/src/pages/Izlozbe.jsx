import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { pozovi } from '../zahtevi';
import { statusIzlozbe, naziviStatusa, trajanje } from '../pomocne';
import Kartica from '../components/Kartica';
import Dugme from '../components/Dugme';

// slika koja se prikazuje dok izložba nema nijednu fotografiju
const BEZ_FOTOGRAFIJE = '/slike/bez-fotografije.svg';

// Početna stranica: sve izložbe, a za izabranu opis, fotografije i prijava za dolazak.
function Izlozbe({ korisnik }) {
  const [izlozbe, setIzlozbe] = useState([]);
  const [izabranaId, setIzabranaId] = useState(null);
  const [redniBroj, setRedniBroj] = useState(0);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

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
    setPoruka('');
    setGreska('');
    window.scrollTo(0, 0);
  }

  // Listanje fotografija: posle poslednje ponovo dolazi prva, a pre prve poslednja.
  function listaj(korak) {
    const ukupno = izabrana.fotografije.length;
    setRedniBroj((redniBroj + korak + ukupno) % ukupno);
  }

  async function prijaviSe() {
    // posetilac koji nije prijavljen prvo mora da se prijavi ili napravi nalog
    if (!korisnik) {
      navigate('/prijava');
      return;
    }

    setPoruka('');
    setGreska('');

    try {
      const prijava = await pozovi('POST', '/prijave', { izlozbaId: izabrana.id });

      const uspeh = 'Prijava je uspela. ';

      if (prijava.mejlPoslat) {
        setPoruka(uspeh + 'Potvrda sa QR kodom je poslata na adresu ' + korisnik.email + '.');
      } else {
        setPoruka(uspeh + 'Mejl nije poslat, a karta se nalazi na stranici Moje karte.');
      }
    } catch (err) {
      setGreska(err.message);
    }
  }

  let detalji = null;

  if (izabrana) {
    const status = statusIzlozbe(izabrana);
    const fotografija = izabrana.fotografije[redniBroj];
    const galerija = izabrana.galerija;
    // prijavu vide posetioci i oni koji još nisu prijavljeni, i to dok izložba nije završena
    const mozePrijava = status !== 'zavrsena' && (!korisnik || korisnik.uloga === 'posetilac');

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

          {status === 'zavrsena' && (
            <p className="napomena">Izložba je završena, pa prijava više nije moguća.</p>
          )}

          <div className="detalji__dugmad">
            {mozePrijava && <Dugme naKlik={prijaviSe}>Prijavi se za dolazak</Dugme>}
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
        Izaberite izložbu da biste videli opis i fotografije i prijavili dolazak.
      </p>

      {poruka && <p className="poruka poruka--uspeh">{poruka}</p>}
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
