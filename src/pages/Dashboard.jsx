import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [stats, setStats] = useState({ products: 0, customers: 0, sales: 0 });

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    async function fetchUserAndStats() {
      try {
        const res = await fetch("http://localhost:3001/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
          setUsername(data.username);
          setRole(data.role);
        }

        const statsRes = await fetch("http://localhost:3001/dashboard/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const statsData = await statsRes.json();
        if (statsRes.ok) {
          setStats(statsData);
        }
      } catch (err) {
        toast.error("Failed to load dashboard");
      }
    }

    fetchUserAndStats();
  }, [token]);

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        Welcome back, {username} 🌼
      </h1>
      <p className="text-gray-600 mb-8">
        Role: <span className="font-medium text-purple-600">{role}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-purple-300 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Inventory
          </h2>
          <p className="text-3xl font-bold text-purple-900">{stats.products}</p>
        </div>
        <div className="bg-white border border-purple-300 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Customers
          </h2>
          <p className="text-3xl font-bold text-purple-900">
            {stats.customers}
          </p>
        </div>
        <div className="bg-white border border-purple-300 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-purple-700 mb-2">Sales</h2>
          <p className="text-3xl font-bold text-purple-900">
            ${stats.sales.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
