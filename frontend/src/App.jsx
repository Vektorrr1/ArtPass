import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { pozovi } from './zahtevi';
import Navigacija from './components/Navigacija';
import ZasticenaRuta from './components/ZasticenaRuta';
import Izlozbe from './pages/Izlozbe';
import Prijava from './pages/Prijava';
import Karte from './pages/Karte';
import Administracija from './pages/Administracija';

function App() {
  // prijavljeni korisnik se čuva i u pregledaču, da ostane prijavljen posle osvežavanja
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const navigate = useNavigate();

  function zapamtiPrijavu(odgovor) {
    localStorage.setItem('token', odgovor.token);
    localStorage.setItem('korisnik', JSON.stringify(odgovor.korisnik));
    setKorisnik(odgovor.korisnik);
    navigate('/');
  }

  async function odjava() {
    try {
      await pozovi('POST', '/auth/odjava');
    } catch (err) {
      // token se briše i kada server nije dostupan
    }

    localStorage.removeItem('token');
    localStorage.removeItem('korisnik');
    setKorisnik(null);
    navigate('/');
  }

  return (
    <>
      <Navigacija korisnik={korisnik} odjava={odjava} />

      <main className="sadrzaj">
        <Routes>
          <Route path="/" element={<Izlozbe korisnik={korisnik} />} />
          <Route path="/prijava" element={<Prijava posleUspeha={zapamtiPrijavu} />} />
          <Route
            path="/karte"
            element={
              <ZasticenaRuta korisnik={korisnik} uloge={['posetilac', 'kontrolor']}>
                <Karte korisnik={korisnik} />
              </ZasticenaRuta>
            }
          />
          <Route
            path="/admin"
            element={
              <ZasticenaRuta korisnik={korisnik} uloge={['admin']}>
                <Administracija />
              </ZasticenaRuta>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
