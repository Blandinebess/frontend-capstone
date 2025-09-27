import { useState } from "react";
import { addProduct } from "../lib/api"; // ✅ Use addProduct instead of post
import toast from "react-hot-toast";

export default function AddProductForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock_quantity: "", // ✅ Changed to stock_quantity to match API
  });

  const token = localStorage.getItem("token"); // ✅ Get token

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct(formData, token); // ✅ Use addProduct with token
      toast.success("Product added successfully!");
      setFormData({ name: "", price: "", stock_quantity: "" }); // ✅ Reset with stock_quantity
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error("Failed to add product");
      console.error("Add product error:", err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="fade-in bg-white p-6 rounded-lg shadow-lg mb-8 border border-accent-gold max-w-xl font-serif text-deep-purple"
    >
      <h3 className="text-xl font-bold mb-4">Add Product</h3>

      <label className="block mb-2 text-sm font-medium">Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product Name"
        className="w-full p-2 border border-gray-300 rounded mb-4"
        required
      />

      <label className="block mb-2 text-sm font-medium">Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        step="0.01"
        className="w-full p-2 border border-gray-300 rounded mb-4"
        required
      />

      <label className="block mb-2 text-sm font-medium">Stock</label>
      <input
        type="number"
        name="stock_quantity"
        value={formData.stock_quantity}
        onChange={handleChange}
        placeholder="Stock Quantity"
        className="w-full p-2 border border-gray-300 rounded mb-4"
        required
      />

      <button
        type="submit"
        className="mt-4 bg-accent-gold text-white px-4 py-2 rounded hover:bg-yellow-600 transition w-full"
      >
        Add Product
      </button>
    </form>
  );
}
