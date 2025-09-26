import { useEffect, useState } from "react";
import { post, get } from "../lib/api";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [editingCustomer, setEditingCustomer] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const data = await get("/customers");
    setCustomers(data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    await post("/customers", formData);
    setFormData({ name: "", email: "", phone: "" });
    fetchCustomers();
  };

  const handleEditClick = (customer) => {
    setEditingCustomer(customer);
  };

  const handleEditChange = (e) => {
    setEditingCustomer({ ...editingCustomer, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await post(`/customers/${editingCustomer.customer_id}`, editingCustomer, {
      method: "PUT",
    });
    setEditingCustomer(null);
    fetchCustomers();
  };

  const handleDelete = async (id) => {
    await post(`/customers/${id}`, {}, { method: "DELETE" });
    fetchCustomers();
  };

  const handleUpload = async (e, id) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("image", file);

    await fetch(`${API_BASE}/customers/${id}/upload-picture`, {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    fetchCustomers();
  };

  return (
    <div className="min-h-screen bg-floral px-6 py-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Customers</h2>

      {/* Add Customer Form */}
      <form
        onSubmit={handleAddCustomer}
        className="bg-white p-6 rounded-lg shadow-lg mb-8 border border-gold max-w-xl"
      >
        <h3 className="text-xl font-bold text-purple-700 mb-4">Add Customer</h3>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition w-full"
        >
          Add Customer
        </button>
      </form>

      {/* Customer Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gold rounded shadow">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Phone</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.customer_id} className="border-t">
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">{c.email}</td>
                <td className="px-4 py-2">{c.phone}</td>
                <td className="px-4 py-2">
                  <button
                    className="text-purple-600 hover:underline mr-2"
                    onClick={() => handleEditClick(c)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:underline mr-2"
                    onClick={() => handleDelete(c.customer_id)}
                  >
                    Delete
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(e, c.customer_id)}
                    className="mt-2"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md border border-gold"
          >
            <h3 className="text-xl font-bold text-purple-700 mb-4">
              Edit Customer
            </h3>
            <input
              type="text"
              name="name"
              value={editingCustomer.name}
              onChange={handleEditChange}
              className="w-full mb-4 px-4 py-2 border rounded"
            />
            <input
              type="email"
              name="email"
              value={editingCustomer.email}
              onChange={handleEditChange}
              className="w-full mb-4 px-4 py-2 border rounded"
            />
            <input
              type="text"
              name="phone"
              value={editingCustomer.phone}
              onChange={handleEditChange}
              className="w-full mb-4 px-4 py-2 border rounded"
            />
            <div className="flex justify-between">
              <button
                type="submit"
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingCustomer(null)}
                className="text-gray-600 hover:underline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
