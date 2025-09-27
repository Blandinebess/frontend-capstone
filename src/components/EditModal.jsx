import { useState, useEffect } from "react";
import { updateProduct } from "../lib/api";
import toast from "react-hot-toast";

function EditModal({ product, token, onClose, onRefresh }) {
  
  const [form, setForm] = useState({ name: "", price: "", stock_quantity: "" }); // ✅ Changed stock to stock_quantity

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        price: product.price || "",
        stock_quantity: product.stock_quantity || product.stock || "", // ✅ Handle both field names
      });
    }
  }, [product]);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(product.id || product.product_id, form, token); // ✅ Handle both id field names
      toast.success("Product updated successfully!");
      if (onRefresh) onRefresh(); // ✅ Changed from onUpdated
      onClose();
    } catch (err) {
      toast.error("Failed to update product");
      console.error("Update error:", err.message);
    }
  };

  if (!product) return null;

  return (
    <div className="modal fade-in fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="modal-content bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4 font-serif text-deep-purple"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Edit Product</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded focus:border-accent-gold focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">Price</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              type="number"
              step="0.01"
              className="w-full p-2 border border-gray-300 rounded focus:border-accent-gold focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">Stock</label>
            <input
              name="stock_quantity"
              value={form.stock_quantity}
              onChange={handleChange}
              type="number"
              className="w-full p-2 border border-gray-300 rounded focus:border-accent-gold focus:outline-none"
              required
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            type="submit"
            className="btn bg-accent-gold text-white px-4 py-2 rounded hover:bg-opacity-90"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn bg-gray-300 text-deep-purple hover:bg-gray-400 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditModal;
