import { useState } from "react";
import toast from "react-hot-toast";
import { post, uploadUserImage } from "../lib/api";

export default function UserForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await post("/users", formData, token);
      const user_id = res.data.user_id;

      if (imageFile) {
        await uploadUserImage(user_id, imageFile, token);
      }

      toast.success("User added successfully!");
      setFormData({ username: "", password: "" });
      setImageFile(null);
      onSuccess();
    } catch (err) {
      toast.error("Failed to add user");
      console.error("Add user error:", err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="fade-in bg-white p-6 rounded-lg shadow-lg mb-8 border border-accent-gold max-w-xl font-serif text-deep-purple"
    >
      <h3 className="text-xl font-bold mb-4">Add User</h3>

      <label className="block mb-2 text-sm font-medium">Username</label>
      <input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
        required
        className="w-full mb-4 px-4 py-2 border rounded"
      />

      <label className="block mb-2 text-sm font-medium">Password</label>
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
        required
        className="w-full mb-4 px-4 py-2 border rounded"
      />

      <label className="block mb-2 text-sm font-medium">Profile Picture</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files[0])}
        className="w-full mb-4 text-sm"
      />

      <button
        type="submit"
        className="mt-2 bg-accent-gold text-white px-4 py-2 rounded hover:bg-yellow-600 transition w-full"
      >
        Add User
      </button>
    </form>
  );
}
