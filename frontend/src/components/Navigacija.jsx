import { Link, NavLink } from 'react-router-dom';

// Meni na vrhu svake stranice.
function Navigacija() {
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
      </div>
    </header>
  );
}

export default Navigacija;
