import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/filmForm";

function AjouterFilm() {
  const { ajouterFilm } = useContext(FilmContext);
  const navigate = useNavigate();
  const [erreurApi, setErreurApi] = useState("");

  const handleAjouter = async (nouveauFilm) => {
    setErreurApi("");
    try {
      await ajouterFilm(nouveauFilm);
      navigate("/films");
    } catch (err) {
      setErreurApi(err.message);
    }
  };

  return (
    <section className="page-formulaire">
      <h1>Ajouter un film</h1>
      {erreurApi && <p className="erreur">{erreurApi}</p>}
      <FilmForm onValider={handleAjouter} texteBouton="Ajouter" />
    </section>
  );
}

export default AjouterFilm;