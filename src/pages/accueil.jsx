import { Link } from "react-router-dom";

function Accueil() {
  return (
    <section className="accueil-page">
      <div className="hero">
        <h1>Application de gestion des films</h1>
        <p>
          Explorez notre catalogue de films, filtrez par titre ou par genre,
          consultez les fiches détaillées et gérez la collection en temps réel.
        </p>
        <Link to="/films" className="btn-primary">
          Découvrir les films
        </Link>
      </div>
    </section>
  );
}

export default Accueil;