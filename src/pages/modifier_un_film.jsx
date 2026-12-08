import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/filmForm";

function ModifierFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, modifierFilm } = useContext(FilmContext);
  const [erreurApi, setErreurApi] = useState("");

  if (loading) {
    return <p>Chargement...</p>;
  }

  const filmTrouve = films.find((item) => String(item.id) === String(id));

  if (!filmTrouve) {
    return (
      <section className="page-formulaire">
        <p>Film introuvable</p>
        <Link to="/films">Retour à la liste des films</Link>
      </section>
    );
  }

  const handleModifier = async (filmModifie) => {
    setErreurApi("");
    try {
      await modifierFilm(filmTrouve.id, filmModifie);
      navigate(`/films/${filmTrouve.id}`);
    } catch (err) {
      setErreurApi(err.message);
    }
  };

  return (
    <section className="page-formulaire">
      <h1>Modifier le film</h1>
      {erreurApi && <p className="erreur">{erreurApi}</p>}
      <FilmForm
        filmInitial={filmTrouve}
        onValider={handleModifier}
        texteBouton="Enregistrer les modifications"
      />
    </section>
  );
}

export default ModifierFilm;