import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";

function FilmDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, supprimerFilm } = useContext(FilmContext);
  const [erreurAction, setErreurAction] = useState("");
  const [suppression, setSuppression] = useState(false);

  if (loading) {
    return <p>Chargement des détails...</p>;
  }

  if (error) {
    return <p className="erreur">Erreur : {error}</p>;
  }

  const film = films.find((item) => String(item.id) === String(id));

  if (!film) {
    return (
      <section className="page-details">
        <p>Film introuvable</p>
        <Link to="/films">Retour à la liste des films</Link>
      </section>
    );
  }

  const handleSupprimer = async () => {
    setSuppression(true);
    setErreurAction("");
    try {
      await supprimerFilm(film.id);
      navigate("/films");
    } catch (err) {
      setErreurAction(err.message);
      setSuppression(false);
    }
  };

  return (
    <section className="page-details">
      <img src={film.affiche} alt={film.titre} className="details-affiche" />
      <div className="details-contenu">
        <h1>{film.titre}</h1>
        <p>
          <strong>Réalisateur :</strong> {film.realisateur}
        </p>
        <p>
          <strong>Genre :</strong> {film.genre}
        </p>
        <p>
          <strong>Année de sortie :</strong> {film.annee}
        </p>
        <p>
          <strong>Durée :</strong> {film.duree} minutes
        </p>
        <p>
          <strong>Note :</strong> {film.note} / 10
        </p>

        {erreurAction && <p className="erreur">{erreurAction}</p>}

        <div className="actions">
          <Link to={`/films/modifier/${film.id}`} className="btn-modifier">
            Modifier
          </Link>
          <button
            type="button"
            onClick={handleSupprimer}
            disabled={suppression}
            className="btn-supprimer"
          >
            {suppression ? "Suppression..." : "Supprimer"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default FilmDetails;