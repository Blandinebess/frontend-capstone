import { useEffect, useState } from "react";
import { post, get } from "../lib/api";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: "", price: "", stock: "" });
  const [valueCard, setValueCard] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchInventory();
    fetchCards();
  }, []);

  const fetchInventory = async () => {
    const data = await get("/inventory");
    setProducts(data);
  };

  const fetchCards = async () => {
    const value = await get("/inventory/value");
    const top = await get("/inventory/top/units");
    const low = await get("/inventory/low-stock/5");
    setValueCard(value);
    setTopProducts(top);
    setLowStock(low);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    await post("/inventory", formData);
    setFormData({ name: "", price: "", stock: "" });
    fetchInventory();
    fetchCards();
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
  };

  const handleEditChange = (e) => {
    setEditingProduct({ ...editingProduct, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await post(`/inventory/${editingProduct.product_id}`, editingProduct, {
      method: "PUT",
    });
    setEditingProduct(null);
    fetchInventory();
    fetchCards();
  };

  const handleDelete = async (id) => {
    await post(`/inventory/${id}`, {}, { method: "DELETE" });
    fetchInventory();
    fetchCards();
  };

  const handleUpload = async (e, id) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("image", file);

    await fetch(`${API_BASE}/inventory/${id}/upload-picture`, {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    fetchInventory();
  };

  return (
    <div className="min-h-screen bg-floral px-6 py-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Inventory</h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow border border-gold">
          <h3 className="text-lg font-semibold text-purple-700">Total Value</h3>
          <p className="text-gray-700">${valueCard?.total_value || "0.00"}</p>
        </div>
        <div className="bg-white p-4 rounded shadow border border-gold">
          <h3 className="text-lg font-semibold text-purple-700">Top 5 Sold</h3>
          <ul className="text-gray-700 list-disc ml-4">
            {topProducts.map((p) => (
              <li key={p.product_id}>
                {p.name} ({p.units_sold})
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow border border-gold">
          <h3 className="text-lg font-semibold text-purple-700">Low Stock</h3>
          <ul className="text-red-600 list-disc ml-4">
            {lowStock.map((p) => (
              <li key={p.product_id}>
                {p.name} ({p.stock})
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Add Product Form */}
      <form
        onSubmit={handleAddProduct}
        className="bg-white p-6 rounded-lg shadow-lg mb-8 border border-gold max-w-xl"
      >
        <h3 className="text-xl font-bold text-purple-700 mb-4">Add Product</h3>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          placeholder="Stock"
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition w-full"
        >
          Add Product
        </button>
      </form>

      {/* Product Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gold rounded shadow">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Stock</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.product_id} className="border-t">
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2">${p.price}</td>
                <td className="px-4 py-2">{p.stock}</td>
                <td className="px-4 py-2">
                  <button
                    className="text-purple-600 hover:underline mr-2"
                    onClick={() => handleEditClick(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:underline mr-2"
                    onClick={() => handleDelete(p.product_id)}
                  >
                    Delete
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(e, p.product_id)}
                    className="mt-2"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md border border-gold"
          >
            <h3 className="text-xl font-bold text-purple-700 mb-4">
              Edit Product
            </h3>
            <input
              type="text"
              name="name"
              value={editingProduct.name}
              onChange={handleEditChange}
              className="w-full mb-4 px-4 py-2 border rounded"
            />
            <input
              type="number"
              name="price"
              value={editingProduct.price}
              onChange={handleEditChange}
              className="w-full mb-4 px-4 py-2 border rounded"
            />
            <input
              type="number"
              name="stock"
              value={editingProduct.stock}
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
                onClick={() => setEditingProduct(null)}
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
