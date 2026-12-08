import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="Navbar">
      <Link to="/">Accueil</Link>
      <Link to="/films">Films</Link>
      <Link to="/films/ajouter">Ajouter un film</Link>
    </nav>
  );
}

export default Navbar;