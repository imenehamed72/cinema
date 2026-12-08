import { useContext, useState } from "react";
import { FilmContext } from "../context/FilmContext";
import FilmCard from "../components/FilmCard";

function ListeFilms() {
  const { films, loading, error } = useContext(FilmContext);
  const [rechercheTitre, setRechercheTitre] = useState("");
  const [filtreGenre, setFiltreGenre] = useState("");

  const genresDisponibles = [
    ...new Set(films.map((film) => film.genre).filter(Boolean)),
  ];

  const filmsFiltres = films.filter((film) => {
    const correspondTitre = film.titre
      .toLowerCase()
      .includes(rechercheTitre.trim().toLowerCase());
    const correspondGenre = filtreGenre === "" || film.genre === filtreGenre;
    return correspondTitre && correspondGenre;
  });

  if (loading) {
    return <p>Chargement des films...</p>;
  }

  if (error) {
    return <p className="erreur">Erreur : {error}</p>;
  }

  return (
    <section className="page-films">
      <h1>Liste des films</h1>

      <div className="barre-filtres">
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={rechercheTitre}
          onChange={(e) => setRechercheTitre(e.target.value)}
        />

        <select
          value={filtreGenre}
          onChange={(e) => setFiltreGenre(e.target.value)}
        >
          <option value="">Tous les genres</option>
          {genresDisponibles.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {filmsFiltres.length === 0 ? (
        <p>Aucun film trouvé.</p>
      ) : (
        <div className="grille-films">
          {filmsFiltres.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListeFilms;