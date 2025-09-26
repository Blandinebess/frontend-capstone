import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Step 1: Register user
      const res = await fetch("http://localhost:3001/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Error registering");
        setLoading(false);
        return;
      }

      // Step 2: Upload profile picture (optional)
      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        const uploadRes = await fetch(
          `http://localhost:3001/auth/${username}/upload-picture`,
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          toast.error(uploadData.message || "Image upload failed");
        }
      }

      toast.success("Registered successfully!");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-white">
      <Toaster position="top-right" />
      <form
        onSubmit={handleSubmit}
        className="p-6 bg-white rounded-xl shadow-lg w-96 border border-purple-300"
      >
        <h2 className="text-3xl font-bold text-purple-700 mb-4 text-center">
          Create Account 🌼
        </h2>

        <input
          className="border border-purple-300 p-2 w-full mb-3 rounded focus:ring-2 focus:ring-purple-400"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="border border-purple-300 p-2 w-full mb-3 rounded focus:ring-2 focus:ring-purple-400"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-purple-300 p-2 w-full mb-3 rounded focus:ring-2 focus:ring-purple-400"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="mb-3 text-sm text-gray-600"
        />

        <button
          className={`w-full py-2 rounded text-white ${
            loading ? "bg-purple-300" : "bg-purple-600 hover:bg-purple-700"
          }`}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
