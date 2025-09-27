import { useState } from "react";
import toast from "react-hot-toast";
import { updateUser, deleteUser, uploadUserImage } from "../lib/api";

export default function UserTable({ users, token, onRefresh }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ username: "", password: "" });
  const [imageFile, setImageFile] = useState(null);

  const startEdit = (user) => {
    setEditing(user.user_id);
    setForm({ username: user.username, password: "" });
    setImageFile(null);
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm({ username: "", password: "" });
    setImageFile(null);
  };

  const saveEdit = async (id) => {
    try {
      await updateUser(id, form, token);
      if (imageFile) {
        await uploadUserImage(id, imageFile, token);
      }
      toast.success("User updated!");
      cancelEdit();
      onRefresh();
    } catch (err) {
      toast.error("Update failed");
      console.error("User update error:", err.message);
    }
  };

  const removeUser = async (id) => {
    if (confirm("Delete this user?")) {
      try {
        await deleteUser(id, token);
        toast.success("User deleted");
        onRefresh();
      } catch (err) {
        toast.error("Delete failed");
        console.error("User delete error:", err.message);
      }
    }
  };

  return (
    <div className="fade-in overflow-x-auto bg-white rounded shadow border border-accent-gold mt-8 font-serif text-deep-purple">
      <table className="min-w-full table-auto">
        <thead className="bg-purple-100 text-purple-700">
          <tr>
            <th className="px-4 py-2 text-left">Photo</th>
            <th className="px-4 py-2 text-left">Username</th>
            <th className="px-4 py-2 text-left">Created</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.user_id} className="border-t">
              <td className="px-4 py-2">
                {u.profile_pic ? (
                  <img
                    src={u.profile_pic}
                    alt={u.username}
                    className="h-12 w-12 object-cover rounded border border-accent-gold"
                  />
                ) : (
                  <span className="text-gray-400 italic">No photo</span>
                )}
                {editing === u.user_id && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    className="mt-2 text-sm"
                  />
                )}
              </td>
              <td className="px-4 py-2">
                {editing === u.user_id ? (
                  <input
                    value={form.username}
                    onChange={(e) =>
                      setForm({ ...form, username: e.target.value })
                    }
                    className="border rounded px-2 py-1 w-full"
                  />
                ) : (
                  u.username
                )}
              </td>
              <td className="px-4 py-2">
                {new Date(u.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-2 space-x-2">
                {editing === u.user_id ? (
                  <>
                    <input
                      type="password"
                      placeholder="New password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      className="border rounded px-2 py-1 w-40 mb-2"
                    />
                    <br />
                    <button
                      onClick={() => saveEdit(u.user_id)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(u)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => removeUser(u.user_id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
