import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { get } from "../lib/api";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const linkClass = (path) =>
    `transition hover:text-accent-gold ${
      location.pathname === path
        ? "font-semibold text-accent-gold border-b-2 border-accent-gold"
        : "text-white"
    }`;

  useEffect(() => {
    if (!token) return;

    get("/auth/me")
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-deep-purple text-white px-6 py-4 shadow-md font-serif">
      <div className="flex justify-between items-center flex-wrap">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          <Link to="/" className="hover:text-accent-gold transition">
            Supermarket ✨
          </Link>
        </h1>

        {/* Navigation Links */}
        <ul className="flex gap-4 items-center text-sm md:text-base flex-wrap">
          <li>
            <Link to="/" className={linkClass("/")}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/inventory" className={linkClass("/inventory")}>
              Inventory
            </Link>
          </li>
          <li>
            <Link to="/customers" className={linkClass("/customers")}>
              Customers
            </Link>
          </li>
          <li>
            <Link to="/sales" className={linkClass("/sales")}>
              Sales
            </Link>
          </li>
          <li>
            <Link to="/users" className={linkClass("/users")}>
              Users
            </Link>
          </li>
          <li>
            <Link to="/settings" className={linkClass("/settings")}>
              Settings
            </Link>
          </li>

          {/* Auth Section */}
          {user ? (
            <li className="flex items-center space-x-3 ml-4">
              {user.profile_pic ? (
                <img
                  src={`data:image/png;base64,${user.profile_pic}`}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-white object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-white text-deep-purple flex items-center justify-center font-bold border border-white">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-sm font-medium">{user.username}</span>
              <button
                onClick={handleLogout}
                className="ml-2 text-xs bg-white text-deep-purple px-2 py-1 rounded hover:bg-purple-100"
              >
                Logout
              </button>
            </li>
          ) : (
            <>
              <li>
                <Link to="/login" className={linkClass("/login")}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className={linkClass("/register")}>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
