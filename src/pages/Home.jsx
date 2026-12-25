import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <h1>MiniBlog Explorer</h1>
      <p>Parcourez des articles, lisez les commentaires et découvrez leurs auteurs.</p>
      <p><Link to="/articles">Voir les articles</Link></p>
      <p><Link to="/auteurs">Voir les auteurs</Link></p>
    </>
  );
}