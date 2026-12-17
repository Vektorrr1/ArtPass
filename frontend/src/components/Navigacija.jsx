import { Link, NavLink } from 'react-router-dom';
import Dugme from './Dugme';

// Meni na vrhu svake stranice.
function Navigacija({ korisnik, odjava }) {
  const uloga = korisnik ? korisnik.uloga : null;

  return (
    <header className="navigacija">
      <div className="navigacija__sadrzaj">
        <Link to="/" className="navigacija__logo">
          Art<span>Pass</span>
        </Link>

        <nav className="navigacija__linkovi">
          <NavLink to="/" end>
            Izložbe
          </NavLink>
        </nav>

        {korisnik ? (
          <div className="navigacija__korisnik">
            <span>
              {korisnik.ime} ({uloga})
            </span>
            <Dugme izgled="sporedno" malo naKlik={odjava}>
              Odjava
            </Dugme>
          </div>
        ) : (
          <Link to="/prijava" className="dugme dugme--glavno dugme--malo">
            Prijava
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navigacija;
