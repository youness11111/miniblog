import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const { data: user, loading, error } = useFetch(`${API_URL}/users/${id}`);
  const { data: posts } = useFetch(`${API_URL}/users/${id}/posts`);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1>{user.name}</h1>
      <p>Email : {user.email}</p>
      <p>Ville : {user.address.city}</p>

      <h2>Articles de l'auteur ({posts?.length ?? 0})</h2>
      <ul>
        {posts?.map((p) => (
          <li key={p.id}>
            <Link to={"/articles/" + p.id}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}