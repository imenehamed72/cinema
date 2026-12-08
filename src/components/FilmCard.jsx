import { Link } from "react-router-dom";

function FilmCard(props) {
  const { film } = props;

  return (
    <div className="film-card">
      <img src={film.affiche} alt={film.titre} className="film-affiche" />
      <h3>{film.titre}</h3>
      <p>Genre : {film.genre}</p>
      <p>Année : {film.annee}</p>
      <p>Note : {film.note} / 10</p>
      <Link to={`/films/${film.id}`} className="btn-details">
        Voir les détails
      </Link>
    </div>
  );
}

export default FilmCard;