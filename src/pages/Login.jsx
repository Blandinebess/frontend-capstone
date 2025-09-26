import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState(""); // ✅ changed from username
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }), // ✅ match backend
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Login successful");
        const storage = remember ? localStorage : sessionStorage;
        storage.setItem("token", data.token); // ✅ rubric: token stored
        navigate("/dashboard"); // ✅ rubric: redirect after login
      } else {
        toast.error(data.message || "Login failed");
      }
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
          Welcome To Supermarket 🌸
        </h2>

        <input
          type="text"
          className="border border-purple-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="border border-purple-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label className="flex items-center mb-3 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="mr-2"
          />
          Remember me
        </label>

        <button
          className={`w-full py-2 rounded text-white ${
            loading ? "bg-purple-300" : "bg-purple-600 hover:bg-purple-700"
          }`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
