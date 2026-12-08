import { useEffect, useState } from "react";
import { FilmContext } from "./FilmContext";
import {
  createFilm,
  deleteFilmById,
  getAllFilms,
  updateFilmById,
} from "../services/FilmServices";

export function FilmProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const chargerFilms = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllFilms();
      setFilms(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerFilms();
  }, []);

  const ajouterFilm = async (nouveauFilm) => {
    const filmCree = await createFilm(nouveauFilm);
    setFilms((prev) => [...prev, filmCree]);
    return filmCree;
  };

  const modifierFilm = async (id, filmModifie) => {
    const filmMisAJour = await updateFilmById(id, filmModifie);
    setFilms((prev) =>
      prev.map((film) =>
        String(film.id) === String(id) ? filmMisAJour : film
      )
    );
    return filmMisAJour;
  };

  const supprimerFilm = async (id) => {
    await deleteFilmById(id);
    setFilms((prev) => prev.filter((film) => String(film.id) !== String(id)));
  };

  return (
    <FilmContext.Provider
      value={{
        films,
        loading,
        error,
        chargerFilms,
        ajouterFilm,
        modifierFilm,
        supprimerFilm,
      }}
    >
      {children}
    </FilmContext.Provider>
  );
}