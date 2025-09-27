import { useEffect, useState, useCallback } from "react";
import {
  fetchProducts, // ✅ updated name
  fetchInventoryValue,
  fetchTopProducts,
  fetchLowStock,
} from "../lib/api";

import InventoryCards from "../components/InventoryCards";
import AddProductForm from "../components/AddProductForm";
import InventoryTable from "../components/InventoryTable";
import EditModal from "../components/EditModal";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [valueCard, setValueCard] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const fetchInventoryData = useCallback(async () => {
    try {
      const res = await fetchProducts(); // ✅ updated function call
      setProducts(res);
    } catch (err) {
      console.error("Failed to fetch inventory:", err);
    }
  }, []);

  const fetchCards = useCallback(async () => {
    try {
      setLoading(true);
      const [value, top, low] = await Promise.all([
        fetchInventoryValue(),
        fetchTopProducts(),
        fetchLowStock(5),
      ]);
      setValueCard(value);
      setTopProducts(top);
      setLowStock(low);
    } catch (err) {
      console.error("Failed to fetch cards:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInventoryData();
    fetchCards();
  }, [fetchInventoryData, fetchCards]);

  if (loading) {
    return (
      <div className="min-h-screen bg-floral-bg flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-floral-bg px-6 py-10 font-serif text-deep-purple">
      <div className="container mx-auto">
        <header>
          <h2 className="text-3xl font-bold mb-6">Inventory Management</h2>
        </header>

        <InventoryCards
          valueCard={valueCard}
          topProducts={topProducts}
          lowStock={lowStock}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <AddProductForm
              token={token}
              onSuccess={() => {
                fetchInventoryData();
                fetchCards();
              }}
            />
          </div>
          <div className="lg:col-span-2">
            <InventoryTable
              products={products}
              token={token}
              onRefresh={() => {
                fetchInventoryData();
                fetchCards();
              }}
            />
          </div>
        </div>

        {editingProduct && (
          <EditModal
            product={editingProduct}
            token={token}
            onClose={() => setEditingProduct(null)}
            onRefresh={() => {
              fetchInventoryData();
              fetchCards();
            }}
          />
        )}
      </div>
    </section>
  );
}
