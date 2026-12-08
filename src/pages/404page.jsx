import { Link } from "react-router-dom";

function Page404() {
  return (
    <section className="not-found-page">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn-primary">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default Page404;