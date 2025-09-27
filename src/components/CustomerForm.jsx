import { useState } from "react";
import { post } from "../lib/api"; // ✅ Correct relative import
import toast from "react-hot-toast";

export default function CustomerForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await post("/customers", formData);
      toast.success("Customer added successfully!");
      setFormData({ name: "", email: "", phone: "" });
      onSuccess();
    } catch (err) {
      toast.error("Failed to add customer");
      console.error("Add customer error:", err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="fade-in bg-white p-6 rounded-lg shadow-lg mb-8 border border-accent-gold max-w-xl font-serif text-deep-purple"
    >
      <h3 className="text-xl font-bold mb-4">Add Customer</h3>

      <label className="block mb-2 text-sm font-medium">Full Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Customer Name"
        required
      />

      <label className="block mb-2 text-sm font-medium">Email</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email Address"
        required
      />

      <label className="block mb-2 text-sm font-medium">Phone</label>
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        required
      />

      <button
        type="submit"
        className="mt-4 bg-accent-gold text-white px-4 py-2 rounded hover:bg-yellow-600 transition w-full"
      >
        Add Customer
      </button>
    </form>
  );
}
