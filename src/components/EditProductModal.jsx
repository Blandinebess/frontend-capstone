/*
Skeleton -> raw HTML
Style it up
functionality
*/
import { useState, useEffect } from "react";

export default function EditProductModal({ product, onUpdate, onClose }) {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setStock(product.stock);
      setPrice(product.price);
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ ...product, name, stock: Number(stock), price: Number(price) });
    onClose();
  };

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96 font-elegant"
      >
        <h2 className="text-2xl text-royal font-bold mb-4">Edit Product</h2>
        <input
          className="border p-2 w-full mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-3"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <div className="flex justify-between">
          <button
            type="submit"
            className="bg-royal text-white px-4 py-2 rounded hover:bg-gold hover:text-royal transition"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-red-500 hover:underline"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}