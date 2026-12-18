import { Navigate } from 'react-router-dom';

// Stranicu vidi samo prijavljen korisnik koji ima neku od navedenih uloga.
// Neprijavljen korisnik se šalje na prijavu, a korisnik sa drugom ulogom na početnu stranicu.
function ZasticenaRuta({ korisnik, uloge, children }) {
  if (!korisnik) {
    return <Navigate to="/prijava" />;
  }

  if (!uloge.includes(korisnik.uloga)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ZasticenaRuta;
