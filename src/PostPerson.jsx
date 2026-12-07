import axios from "axios";
import { Save, UserPlus } from "lucide-react";
import { useState } from "react";

const usersUrl = "https://jsonplaceholder.typicode.com/users";

function PostPerson({
  name,
  email,
  editingId,
  onNameChange,
  onEmailChange,
  onAddPerson,
  onUpdatePerson,
  onCancelEdit,
  disabled,
}) {
  const [isPosting, setIsPosting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      onUpdatePerson({ id: editingId, name, email });
      return;
    }

    const approved = window.confirm(
      "Add this person? Click OK to continue or Cancel to stop.",
    );
    if (!approved) {
      return;
    }

    setIsPosting(true);
    setError("");
    setMessage("Adding the person in 3 seconds...");

    try {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      await axios.post(usersUrl, { name, email });

      const added = onAddPerson({
        id: Date.now(),
        name,
        email,
        isLocal: true,
      });
      if (!added) {
        setMessage("");
        return;
      }

      setMessage("Person added.");
    } catch {
      setError("Could not add this person. Please try again.");
      setMessage("");
    } finally {
      setIsPosting(false);
    }
  }

  return (
    <section className="panel person-form-panel">
      <p className="eyebrow">Manage sample users</p>
      <h2 className="title-with-icon">
        <UserPlus size={22} aria-hidden="true" />
        {editingId === null ? "Add a person" : "Edit person"}
      </h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="new-person-name">Name: </label>
          <input
            id="new-person-name"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            required
            disabled={disabled || isPosting}
          />
        </p>
        <p>
          <label htmlFor="new-person-email">Email: </label>
          <input
            id="new-person-email"
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            required
            disabled={disabled || isPosting}
          />
        </p>
        <button
          className="button button-primary"
          type="submit"
          disabled={disabled || isPosting}
        >
          {isPosting
            ? "Please wait..."
            : editingId === null
              ? "Add person"
              : "Save changes"}
          {!isPosting && editingId !== null && (
            <Save size={16} aria-hidden="true" />
          )}
        </button>
        {editingId !== null && (
          <button
            className="button button-outline"
            type="button"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </form>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

export default PostPerson;
