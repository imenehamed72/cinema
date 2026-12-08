import { useEffect, useState } from "react";

const GENRES = [
  "Action",
  "Aventure",
  "Comédie",
  "Drame",
  "Horreur",
  "Science-fiction",
  "Thriller",
  "Animation",
];

const VALEURS_INITIALES = {
  titre: "",
  realisateur: "",
  genre: "",
  annee: "",
  duree: "",
  note: "",
  affiche: "",
};

function urlValide(url) {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function FilmForm({ filmInitial = null, onValider, texteBouton = "Enregistrer" }) {
  const [form, setForm] = useState(VALEURS_INITIALES);
  const [erreurs, setErreurs] = useState({});
  const [soumission, setSoumission] = useState(false);

  useEffect(() => {
    if (filmInitial) {
      setForm({
        titre: filmInitial.titre ?? "",
        realisateur: filmInitial.realisateur ?? "",
        genre: filmInitial.genre ?? "",
        annee: filmInitial.annee ?? "",
        duree: filmInitial.duree ?? "",
        note: filmInitial.note ?? "",
        affiche: filmInitial.affiche ?? "",
      });
    } else {
      setForm(VALEURS_INITIALES);
    }
  }, [filmInitial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validerFormulaire = () => {
    const nouvellesErreurs = {};
    const anneeActuelle = new Date().getFullYear();
    const anneeNum = Number(form.annee);
    const dureeNum = Number(form.duree);
    const noteNum = Number(form.note);

    if (!form.titre.trim()) {
      nouvellesErreurs.titre = "Le titre est obligatoire.";
    }

    if (!form.realisateur.trim()) {
      nouvellesErreurs.realisateur = "Le réalisateur est obligatoire.";
    }

    if (!form.genre) {
      nouvellesErreurs.genre = "La sélection d'un genre est obligatoire.";
    }

    if (
      form.annee === "" ||
      Number.isNaN(anneeNum) ||
      !Number.isInteger(anneeNum) ||
      anneeNum < 1888 ||
      anneeNum > anneeActuelle
    ) {
      nouvellesErreurs.annee = `L'année doit être comprise entre 1888 et ${anneeActuelle}.`;
    }

    if (form.duree === "" || Number.isNaN(dureeNum) || dureeNum <= 0) {
      nouvellesErreurs.duree = "La durée doit être un nombre strictement positif.";
    }

    if (
      form.note === "" ||
      Number.isNaN(noteNum) ||
      noteNum < 0 ||
      noteNum > 10
    ) {
      nouvellesErreurs.note = "La note doit être comprise entre 0 et 10.";
    }

    if (!form.affiche.trim() || !urlValide(form.affiche)) {
      nouvellesErreurs.affiche = "L'affiche doit être une URL valide (http ou https).";
    }

    return nouvellesErreurs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const erreursTrouvees = validerFormulaire();
    setErreurs(erreursTrouvees);

    if (Object.keys(erreursTrouvees).length > 0) {
      return;
    }

    const payload = {
      titre: form.titre.trim(),
      realisateur: form.realisateur.trim(),
      genre: form.genre,
      annee: Number(form.annee),
      duree: Number(form.duree),
      note: Number(form.note),
      affiche: form.affiche.trim(),
    };

    setSoumission(true);
    try {
      await onValider(payload);
    } finally {
      setSoumission(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="film-form" noValidate>
      <div>
        <label htmlFor="titre">Titre</label>
        <input
          id="titre"
          name="titre"
          type="text"
          value={form.titre}
          onChange={handleChange}
        />
        {erreurs.titre && <p className="erreur">{erreurs.titre}</p>}
      </div>

      <div>
        <label htmlFor="realisateur">Réalisateur</label>
        <input
          id="realisateur"
          name="realisateur"
          type="text"
          value={form.realisateur}
          onChange={handleChange}
        />
        {erreurs.realisateur && <p className="erreur">{erreurs.realisateur}</p>}
      </div>

      <div>
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          name="genre"
          value={form.genre}
          onChange={handleChange}
        >
          <option value="">-- Sélectionner un genre --</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        {erreurs.genre && <p className="erreur">{erreurs.genre}</p>}
      </div>

      <div>
        <label htmlFor="annee">Année de sortie</label>
        <input
          id="annee"
          name="annee"
          type="number"
          value={form.annee}
          onChange={handleChange}
        />
        {erreurs.annee && <p className="erreur">{erreurs.annee}</p>}
      </div>

      <div>
        <label htmlFor="duree">Durée (minutes)</label>
        <input
          id="duree"
          name="duree"
          type="number"
          value={form.duree}
          onChange={handleChange}
        />
        {erreurs.duree && <p className="erreur">{erreurs.duree}</p>}
      </div>

      <div>
        <label htmlFor="note">Note (sur 10)</label>
        <input
          id="note"
          name="note"
          type="number"
          step="0.1"
          value={form.note}
          onChange={handleChange}
        />
        {erreurs.note && <p className="erreur">{erreurs.note}</p>}
      </div>

      <div>
        <label htmlFor="affiche">URL de l'affiche</label>
        <input
          id="affiche"
          name="affiche"
          type="url"
          value={form.affiche}
          onChange={handleChange}
        />
        {erreurs.affiche && <p className="erreur">{erreurs.affiche}</p>}
      </div>

      <button type="submit" disabled={soumission}>
        {soumission ? "Enregistrement..." : texteBouton}
      </button>
    </form>
  );
}

export default FilmForm;