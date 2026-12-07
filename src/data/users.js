const usersKey = "reactverse-users";

export function getSavedUsers() {
  const savedUsers = localStorage.getItem(usersKey);
  if (savedUsers === null) {
    return null;
  }

  const users = JSON.parse(savedUsers);
  if (!Array.isArray(users)) {
    throw new Error("Saved users must be a list.");
  }

  return users;
}

export function saveUsers(users) {
  if (!Array.isArray(users)) {
    throw new TypeError("Users must be a list.");
  }

  localStorage.setItem(usersKey, JSON.stringify(users));
}
