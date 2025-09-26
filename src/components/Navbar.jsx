import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const linkClass = (path) =>
    `hover:text-purple-700 transition ${
      location.pathname === path
        ? "font-semibold text-purple-700 underline"
        : ""
    }`;

  // ✅ Fetch user info from /auth/me
  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:3001/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, []);

  // ✅ Logout logic
  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-purple-600 to-purple-400 text-white shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">Supermarket ✨</h1>

      <div className="space-x-6 text-sm flex items-center">
        <Link to="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link to="/inventory" className={linkClass("/inventory")}>
          Inventory
        </Link>
        <Link to="/customers" className={linkClass("/customers")}>
          Customers
        </Link>
        <Link to="/sales" className={linkClass("/sales")}>
          Sales
        </Link>
        <Link to="/settings" className={linkClass("/settings")}>
          Settings
        </Link>

        {user ? (
          <div className="flex items-center space-x-3 ml-4">
            {user.profile_pic && (
              <img
                src={`data:image/png;base64,${user.profile_pic}`}
                alt="Profile"
                className="w-8 h-8 rounded-full border border-white"
              />
            )}
            <span className="text-sm font-medium">{user.username}</span>
            <button
              onClick={handleLogout}
              className="ml-2 text-xs bg-white text-purple-600 px-2 py-1 rounded hover:bg-purple-100"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/" className={linkClass("/")}>
              Login
            </Link>
            <Link to="/register" className={linkClass("/register")}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
