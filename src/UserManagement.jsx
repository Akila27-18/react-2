import React, { useState, useEffect } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [editingUser, setEditingUser] = useState(null);

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
    };
    setUsers([newUser, ...users]);
    setFormData({ name: "", email: "" });
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    const updatedUsers = users.map((user) =>
      user.id === editingUser.id
        ? { ...user, name: formData.name, email: formData.email }
        : user
    );
    setUsers(updatedUsers);
    setEditingUser(null);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold text-center mb-4">User Management</h1>

        {/* Add / Edit Form */}
        <form
          onSubmit={editingUser ? handleUpdateUser : handleAddUser}
          className="mb-6"
        >
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded w-full mb-2"
            value={formData.name}
            required
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded w-full mb-2"
            value={formData.email}
            required
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <button
            type="submit"
            className={`w-full p-2 rounded ${
              editingUser ? "bg-yellow-500" : "bg-blue-500"
            } text-white`}
          >
            {editingUser ? "Update User" : "Add User"}
          </button>

          {editingUser && (
            <button
              type="button"
              className="mt-2 w-full p-2 rounded bg-gray-500 text-white"
              onClick={() => {
                setEditingUser(null);
                setFormData({ name: "", email: "" });
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        {/* Loading Spinner */}
        {loading && <p className="text-center">Loading users...</p>}

        {/* User List */}
        {!loading && (
          <ul>
            {users.map((user) => (
              <li
                key={user.id}
                className="flex justify-between items-center p-3 border rounded mb-2"
              >
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>

                <div className="space-x-2">
                  <button
                    onClick={() => handleEditUser(user)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
