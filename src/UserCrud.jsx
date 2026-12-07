import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import { Eye, Pencil, Search, Trash2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getSavedUsers, saveUsers } from "./data/users.js";
import PostPerson from "./PostPerson.jsx";

const usersUrl = "https://jsonplaceholder.typicode.com/users";

function UserCrud() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const savedUsers = getSavedUsers();
        if (savedUsers !== null) {
          setUsers(savedUsers);
        } else {
          const response = await axios.get(usersUrl);
          setUsers(response.data);
          try {
            saveUsers(response.data);
          } catch {
            setError("Could not save users in this browser.");
          }
        }
      } catch {
        setError("Could not load users. Check your connection or saved browser data.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  function saveUserList(nextUsers) {
    try {
      saveUsers(nextUsers);
    } catch {
      setError("Could not save users in this browser.");
      return false;
    }

    setError("");
    setUsers(nextUsers);
    return true;
  }

  function clearForm() {
    setName("");
    setEmail("");
    setEditingId(null);
  }

  function addPerson(person) {
    const updatedUsers = [...users, person];
    if (saveUserList(updatedUsers)) {
      clearForm();
      return true;
    }

    return false;
  }

  function editUser(user) {
    setName(user.name);
    setEmail(user.email);
    setEditingId(user.id);
    setError("");
    setMessage("");
  }

  async function updatePerson(person) {
    setError("");
    setMessage("");

    try {
      const currentUser = users.find(
        (currentUser) => currentUser.id === person.id,
      );
      if (!currentUser) {
        setError("This user could not be found.");
        return;
      }

      if (!currentUser.isLocal) {
        await axios.put(`${usersUrl}/${person.id}`, person);
      }

      const updatedUsers = users.map((currentUser) =>
        currentUser.id === person.id
          ? { ...currentUser, ...person }
          : currentUser,
      );
      if (!saveUserList(updatedUsers)) {
        return;
      }

      setMessage("User updated.");
      clearForm();
    } catch {
      setError("Could not update this user. Please try again.");
    }
  }

  async function deleteUser(id) {
    const approved = window.confirm("Are you sure you want to delete this user?");
    if (!approved) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const userToDelete = users.find((user) => user.id === id);
      if (!userToDelete) {
        setError("This user could not be found.");
        return;
      }

      if (!userToDelete.isLocal) {
        await axios.delete(`${usersUrl}/${id}`);
      }

      const updatedUsers = users.filter((user) => user.id !== id);
      if (!saveUserList(updatedUsers)) {
        return;
      }

      if (editingId === id) {
        clearForm();
      }
      setMessage("User deleted.");
    } catch {
      setError("Could not delete this user. Please try again.");
    }
  }

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="page-container">
      <section className="page-intro">
        <span className="eyebrow">Axios and JSONPlaceholder</span>
        <h1 className="title-with-icon">
          <Users size={32} aria-hidden="true" />
          Sample users
        </h1>
        <p>Read, add, edit, and delete people using a practice API.</p>
      </section>

      <PostPerson
        name={name}
        email={email}
        editingId={editingId}
        onNameChange={setName}
        onEmailChange={setEmail}
        onAddPerson={addPerson}
        onUpdatePerson={updatePerson}
        onCancelEdit={clearForm}
        disabled={loading}
      />

      <section className="panel">
        {error && <p className="error-message" role="alert">{error}</p>}
        {message && <p className="success-message" role="status">{message}</p>}
        <div className="section-title-row">
          <div>
            <h2>Users</h2>
            <p className="muted">{users.length} sample and added users</p>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search users</span>
            <span className="search-input-wrap">
              <Search size={17} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or email"
              />
            </span>
          </label>
        </div>

        {loading ? (
          <p className="loading-message">Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="empty-message">No users match your search.</p>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td data-label="Name">{user.name}</td>
                    <td data-label="Email">{user.email}</td>
                    <td data-label="Actions">
                      <div className="table-actions">
                        <Link
                          className="text-button"
                          to={`/users/${user.id}`}
                          state={{ user }}
                        >
                          <Eye size={15} aria-hidden="true" />
                          Details
                        </Link>
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => editUser(user)}
                        >
                          <Pencil size={15} aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          className="text-button text-danger"
                          type="button"
                          onClick={() => deleteUser(user.id)}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="note">
          JSONPlaceholder is a demo API and does not permanently save API
          changes. This page saves your user list in this browser, including
          your changes.
        </p>
      </section>
    </main>
  );
}

export default UserCrud;
