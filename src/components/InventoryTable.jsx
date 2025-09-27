import { useState } from "react";
import {
  updateProduct,
  deleteProduct as removeProduct,
  uploadProductImage,
} from "../lib/api";

export default function InventoryTable({ products = [], onRefresh }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [imageFile, setImageFile] = useState(null);

  const startEdit = (product) => {
    setEditing(product.product_id);
    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
    setImageFile(null);
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm({ name: "", price: "", stock: "" });
    setImageFile(null);
  };

  const saveEdit = async (id) => {
    try {
      await updateProduct({ product_id: id, ...form });
      if (imageFile) {
        await uploadProductImage(id, imageFile);
      }
      cancelEdit();
      onRefresh();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update product. Please try again.");
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await removeProduct(id);
        onRefresh();
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete product.");
      }
    }
  };

  return (
    <div className="fade-in overflow-x-auto bg-white rounded shadow border border-accent-gold">
      <table className="min-w-full table-auto">
        <thead className="bg-purple-100 text-purple-700">
          <tr>
            <th className="px-4 py-2 text-left">Image</th>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Price</th>
            <th className="px-4 py-2 text-left">Stock</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="px-4 py-6 text-center text-gray-500 italic"
              >
                No products available.
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.product_id} className="border-t">
                <td className="px-4 py-2">
                  {p.image_url ? (
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-12 w-12 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400 italic">No image</span>
                  )}
                  {editing === p.product_id && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                      className="mt-2 text-sm"
                    />
                  )}
                </td>
                <td className="px-4 py-2">
                  {editing === p.product_id ? (
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    p.name
                  )}
                </td>
                <td className="px-4 py-2">
                  {editing === p.product_id ? (
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    `$${p.price}`
                  )}
                </td>
                <td className="px-4 py-2">
                  {editing === p.product_id ? (
                    <input
                      type="number"
                      value={form.stock}
                      onChange={(e) =>
                        setForm({ ...form, stock: e.target.value })
                      }
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    p.stock
                  )}
                </td>
                <td className="px-4 py-2 space-x-2">
                  {editing === p.product_id ? (
                    <>
                      <button
                        onClick={() => saveEdit(p.product_id)}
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
                        onClick={() => startEdit(p)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteProduct(p.product_id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
