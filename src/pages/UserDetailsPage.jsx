import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getSavedUsers } from "../data/users.js";

const usersUrl = "https://jsonplaceholder.typicode.com/users";

function UserDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const localUser = location.state?.user?.isLocal
    ? location.state.user
    : null;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (localUser) {
      return;
    }

    let isPageOpen = true;

    async function loadUser() {
      try {
        const savedUsers = getSavedUsers();
        const savedUser = savedUsers?.find(
          (savedUser) => String(savedUser.id) === id,
        );
        if (savedUser) {
          if (isPageOpen) {
            setUser(savedUser);
          }
          return;
        }

        const response = await axios.get(`${usersUrl}/${id}`);
        if (isPageOpen) {
          setUser(response.data);
        }
      } catch {
        if (isPageOpen) {
          setError("Could not load this user. Please return to the users page.");
        }
      } finally {
        if (isPageOpen) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      isPageOpen = false;
    };
  }, [id, localUser]);

  const displayedUser = localUser || user;

  return (
    <main className="page-container narrow-page">
      <Link className="back-link" to="/users">
        Back to Users
      </Link>
      {loading && !localUser ? (
        <p className="loading-message">Loading user details...</p>
      ) : error && !localUser ? (
        <p className="error-message" role="alert">{error}</p>
      ) : displayedUser ? (
        <section className="panel details-card">
          <span className="eyebrow">User details</span>
          <h1>{displayedUser.name}</h1>
          <p className="detail-row">
            <strong>Username</strong>
            <span>{displayedUser.username || "Added in this session"}</span>
          </p>
          <p className="detail-row">
            <strong>Email</strong>
            <span>{displayedUser.email}</span>
          </p>
          <p className="detail-row">
            <strong>Phone</strong>
            <span>{displayedUser.phone || "Not provided"}</span>
          </p>
          <p className="detail-row">
            <strong>Website</strong>
            <span>{displayedUser.website || "Not provided"}</span>
          </p>
          <p className="detail-row">
            <strong>Address</strong>
            <span>
              {displayedUser.address
                ? `${displayedUser.address.street}, ${displayedUser.address.city}`
                : "Not provided"}
            </span>
          </p>
        </section>
      ) : (
        <p className="error-message">User not found.</p>
      )}
    </main>
  );
}

export default UserDetailsPage;
