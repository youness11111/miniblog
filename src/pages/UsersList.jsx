import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1>Auteurs</h1>
      <div className="grille">
        {users.map((u) => (
          <div key={u.id} className="carte">
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <p>{u.address.city}</p>
            <Link to={"/auteurs/" + u.id}>Voir le profil</Link>
          </div>
        ))}
      </div>
    </>
  );
}