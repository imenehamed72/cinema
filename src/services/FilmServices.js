const API_URL = "http://localhost:3000/movies";

export async function getAllFilms() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des films.");
  }
  return await response.json();
}

export async function getFilmById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Film introuvable.");
  }
  return await response.json();
}

export async function createFilm(filmData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(filmData),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout du film.");
  }
  return await response.json();
}

export async function updateFilmById(id, filmData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(filmData),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la modification du film.");
  }
  return await response.json();
}

export async function deleteFilmById(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la suppression du film.");
  }
  return true;
}