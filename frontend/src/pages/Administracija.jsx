import { useState, useEffect } from 'react';
import { pozovi } from '../zahtevi';
import { trajanje } from '../pomocne';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

const praznaIzlozba = {
  naziv: '',
  umetnik: '',
  opis: '',
  datumOd: '',
  datumDo: '',
  galerijaId: ''
};
const praznaFotografija = { izlozbaId: '', naslov: '', adresa: '' };

// Stranica administratora: unos, izmena i brisanje izložbi i dodavanje fotografija.
function Administracija() {
  const [izlozbe, setIzlozbe] = useState([]);
  const [galerije, setGalerije] = useState([]);
  const [izlozba, setIzlozba] = useState(praznaIzlozba);
  const [idIzmene, setIdIzmene] = useState(null);
  const [fotografija, setFotografija] = useState(praznaFotografija);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  async function ucitajPodatke() {
    try {
      const podaciIzlozbi = await pozovi('GET', '/izlozbe');
      const podaciGalerija = await pozovi('GET', '/galerije');
      setIzlozbe(podaciIzlozbi);
      setGalerije(podaciGalerija);
    } catch (err) {
      setGreska(err.message);
    }
  }

  useEffect(() => {
    ucitajPodatke();
  }, []);

  function ocistiPoruke() {
    setPoruka('');
    setGreska('');
  }

  // Podaci izabrane izložbe se upisuju u formu na vrhu stranice.
  function zapocniIzmenu(izabrana) {
    setIdIzmene(izabrana.id);
    setIzlozba({
      naziv: izabrana.naziv,
      umetnik: izabrana.umetnik,
      opis: izabrana.opis,
      datumOd: izabrana.datumOd,
      datumDo: izabrana.datumDo,
      galerijaId: izabrana.galerijaId
    });
    ocistiPoruke();
    window.scrollTo(0, 0);
  }

  function odustani() {
    setIdIzmene(null);
    setIzlozba(praznaIzlozba);
  }

  async function sacuvajIzlozbu(e) {
    e.preventDefault();
    ocistiPoruke();

    try {
      if (idIzmene) {
        await pozovi('PUT', '/izlozbe/' + idIzmene, izlozba);
        setPoruka('Izložba je izmenjena.');
      } else {
        await pozovi('POST', '/izlozbe', izlozba);
        setPoruka('Izložba je dodata.');
      }

      odustani();
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  async function obrisiIzlozbu(izabrana) {
    if (!window.confirm('Obrisati izložbu "' + izabrana.naziv + '"?')) {
      return;
    }

    ocistiPoruke();

    try {
      await pozovi('DELETE', '/izlozbe/' + izabrana.id);
      setPoruka('Izložba je obrisana.');
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  async function dodajFotografiju(e) {
    e.preventDefault();
    ocistiPoruke();

    // id izložbe je deo adrese zahteva, pa izložba mora da bude izabrana
    if (!fotografija.izlozbaId) {
      setGreska('Izaberite izložbu kojoj dodajete fotografiju');
      return;
    }

    try {
      const podaci = { naslov: fotografija.naslov, adresa: fotografija.adresa };
      await pozovi('POST', '/izlozbe/' + fotografija.izlozbaId + '/fotografije', podaci);
      setFotografija(praznaFotografija);
      setPoruka('Fotografija je dodata.');
      await ucitajPodatke();
    } catch (err) {
      setGreska(err.message);
    }
  }

  const izborGalerije = [{ vrednost: '', tekst: 'Izaberite galeriju' }];
  galerije.forEach((galerija) => {
    izborGalerije.push({ vrednost: galerija.id, tekst: galerija.naziv + ', ' + galerija.grad });
  });

  const izborIzlozbe = [{ vrednost: '', tekst: 'Izaberite izložbu' }];
  izlozbe.forEach((jedna) => {
    izborIzlozbe.push({ vrednost: jedna.id, tekst: jedna.naziv });
  });

  return (
    <div>
      <h1>Administracija</h1>

      {poruka && <p className="poruka poruka--uspeh">{poruka}</p>}
      {greska && <p className="poruka poruka--greska">{greska}</p>}

      <form className="panel" onSubmit={sacuvajIzlozbu}>
        <h2>{idIzmene ? 'Izmena izložbe' : 'Nova izložba'}</h2>

        <div className="panel__red">
          <Polje
            natpis="Naziv"
            vrednost={izlozba.naziv}
            naPromenu={(naziv) => setIzlozba({ ...izlozba, naziv })}
          />
          <Polje
            natpis="Umetnik"
            vrednost={izlozba.umetnik}
            naPromenu={(umetnik) => setIzlozba({ ...izlozba, umetnik })}
          />
        </div>

        <div className="panel__red">
          <Polje
            natpis="Prvi dan"
            tip="date"
            vrednost={izlozba.datumOd}
            naPromenu={(datumOd) => setIzlozba({ ...izlozba, datumOd })}
          />
          <Polje
            natpis="Poslednji dan"
            tip="date"
            vrednost={izlozba.datumDo}
            naPromenu={(datumDo) => setIzlozba({ ...izlozba, datumDo })}
          />
          <Polje
            natpis="Galerija"
            vrednost={izlozba.galerijaId}
            naPromenu={(galerijaId) => setIzlozba({ ...izlozba, galerijaId })}
            izbori={izborGalerije}
          />
        </div>

        <Polje
          natpis="Opis"
          viseRedova
          vrednost={izlozba.opis}
          naPromenu={(opis) => setIzlozba({ ...izlozba, opis })}
        />

        <div className="panel__dugmad">
          <Dugme tip="submit">{idIzmene ? 'Sačuvaj izmene' : 'Dodaj izložbu'}</Dugme>
          {idIzmene && (
            <Dugme izgled="sporedno" naKlik={odustani}>
              Odustani
            </Dugme>
          )}
        </div>
      </form>

      <form className="panel" onSubmit={dodajFotografiju}>
        <h2>Nova fotografija</h2>

        <div className="panel__red">
          <Polje
            natpis="Izložba"
            vrednost={fotografija.izlozbaId}
            naPromenu={(izlozbaId) => setFotografija({ ...fotografija, izlozbaId })}
            izbori={izborIzlozbe}
          />
          <Polje
            natpis="Naslov fotografije"
            vrednost={fotografija.naslov}
            naPromenu={(naslov) => setFotografija({ ...fotografija, naslov })}
          />
        </div>

        <Polje
          natpis="Adresa slike (link)"
          vrednost={fotografija.adresa}
          naPromenu={(adresa) => setFotografija({ ...fotografija, adresa })}
          primer="https://..."
        />

        <div className="panel__dugmad">
          <Dugme tip="submit">Dodaj fotografiju</Dugme>
        </div>
      </form>

      <div className="panel">
        <h2>Izložbe</h2>

        <div className="tabela-okvir">
          <table className="tabela">
            <thead>
              <tr>
                <th>Naziv</th>
                <th>Umetnik</th>
                <th>Galerija</th>
                <th>Trajanje</th>
                <th>Broj fotografija</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {izlozbe.map((jedna) => (
                <tr key={jedna.id}>
                  <td>{jedna.naziv}</td>
                  <td>{jedna.umetnik}</td>
                  <td>
                    {jedna.galerija.naziv}, {jedna.galerija.grad}
                  </td>
                  <td>{trajanje(jedna)}</td>
                  <td>{jedna.fotografije.length}</td>
                  <td className="tabela__dugmad">
                    <Dugme izgled="sporedno" malo naKlik={() => zapocniIzmenu(jedna)}>
                      Izmeni
                    </Dugme>
                    <Dugme izgled="opasno" malo naKlik={() => obrisiIzlozbu(jedna)}>
                      Obriši
                    </Dugme>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Administracija;
