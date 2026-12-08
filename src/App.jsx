import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FilmProvider } from "./context/FilmProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Accueil from "./pages/accueil";
import ListesDesFilms from "./pages/listes_des_films";
import AjouterUnFilm from "./pages/ajouter_un_film";
import ModifierUnFilm from "./pages/modifier_un_film";
import FilmDetails from "./pages/filmdetails";
import Page404 from "./pages/404page";
import "./App.css";

function App() {
  return (
    <FilmProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main className="contenu-principal">
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/films" element={<ListesDesFilms />} />
              <Route path="/films/ajouter" element={<AjouterUnFilm />} />
              <Route path="/films/modifier/:id" element={<ModifierUnFilm />} />
              <Route path="/films/:id" element={<FilmDetails />} />
              <Route path="*" element={<Page404 />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </FilmProvider>
  );
}

export default App;