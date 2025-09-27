import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import EditModal from "./EditModal";
import { fetchProducts as getProducts } from "../lib/api";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const fetchProducts = useCallback(async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      toast.error("Failed to load products");
      console.error("Fetch error:", err.message);
    }
  }, [token]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleEdit = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">
        Product Inventory
      </h2>
      <table className="w-full border border-purple-300 rounded-lg shadow">
        <thead className="bg-purple-100 text-purple-700">
          <tr>
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Price</th>
            <th className="py-2 px-4 text-left">Stock</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.product_id} className="border-t">
                <td className="py-2 px-4">{product.name}</td>
                <td className="py-2 px-4">
                  ${Number(product.price).toFixed(2)}
                </td>
                <td className="py-2 px-4">{product.stock}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-purple-600 hover:underline"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="py-4 px-4 text-center text-gray-500 italic"
              >
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedProduct && (
        <EditModal
          product={selectedProduct}
          onClose={handleCloseModal}
          onRefresh={fetchProducts}
        />
      )}
    </div>
  );
}
