import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="Header">
      <Link to="/" className="logo">
        CinéGLSI
      </Link>
      <Navbar />
    </header>
  );
}

export default Header;