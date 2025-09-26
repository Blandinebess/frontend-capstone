import { useEffect, useState } from "react";
import {
  get,
  post,
  fetchCustomers,
  fetchProducts,
  createSale,
  addSaleItems,
  fetchSales,
  fetchSalesSummary,
} from "../lib/api";

export default function Sales() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [summary, setSummary] = useState({});
  const [form, setForm] = useState({ customer_id: "", items: [] });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [cust, prod, sale, sum] = await Promise.all([
      fetchCustomers(),
      fetchProducts(),
      fetchSales(),
      fetchSalesSummary(),
    ]);
    setCustomers(cust);
    setProducts(prod);
    setSales(sale);
    setSummary(sum);
  };

  const addItem = () => {
    setForm({
      ...form,
      items: [...form.items, { product_id: "", quantity: 1 }],
    });
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...form.items];
    updatedItems[index][field] = value;
    setForm({ ...form, items: updatedItems });
  };

  const calculateTotal = () => {
    return form.items.reduce((total, item) => {
      const product = products.find(
        (p) => p.product_id === parseInt(item.product_id)
      );
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const total_amount = calculateTotal();
    const sale = await createSale({
      customer_id: form.customer_id,
      total_amount,
    });
    await addSaleItems(sale.sale_id, form.items);
    setForm({ customer_id: "", items: [] });
    fetchData();
  };

  return (
    <div className="min-h-screen bg-floral px-6 py-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Sales</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow border border-gold">
          <h3 className="text-lg font-semibold text-purple-700">Total Sales</h3>
          <p className="text-gray-700">{summary.total_sales || 0}</p>
        </div>
        <div className="bg-white p-4 rounded shadow border border-gold">
          <h3 className="text-lg font-semibold text-purple-700">
            Total Revenue
          </h3>
          <p className="text-gray-700">
            ${summary.total_revenue?.toFixed(2) || "0.00"}
          </p>
        </div>
      </div>

      {/* Record Sale Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg mb-8 border border-gold max-w-2xl"
      >
        <h3 className="text-xl font-bold text-purple-700 mb-4">Record Sale</h3>

        <select
          value={form.customer_id}
          onChange={(e) => setForm({ ...form, customer_id: e.target.value })}
          required
          className="w-full mb-4 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.customer_id} value={c.customer_id}>
              {c.name}
            </option>
          ))}
        </select>

        {form.items.map((item, index) => (
          <div key={index} className="mb-4 flex gap-4">
            <select
              value={item.product_id}
              onChange={(e) =>
                handleItemChange(index, "product_id", e.target.value)
              }
              required
              className="w-2/3 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.product_id} value={p.product_id}>
                  {p.name} (${p.price})
                </option>
              ))}
            </select>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(index, "quantity", parseInt(e.target.value))
              }
              min="1"
              required
              className="w-1/3 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addItem}
          className="mb-4 bg-purple-100 text-purple-700 px-4 py-2 rounded hover:bg-purple-200"
        >
          Add Item
        </button>

        <p className="mb-4 text-gray-700 font-medium">
          Total:{" "}
          <span className="text-purple-700 font-bold">
            ${calculateTotal().toFixed(2)}
          </span>
        </p>

        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition w-full"
        >
          Submit Sale
        </button>
      </form>

      {/* Sales Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gold rounded shadow">
          <thead className="bg-purple-100 text-purple-800">
            <tr>
              <th className="px-4 py-2 text-left">Sale ID</th>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Total</th>
              <th className="px-4 py-2 text-left">Items</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr key={s.sales_id} className="border-t">
                <td className="px-4 py-2">{s.sales_id}</td>
                <td className="px-4 py-2">{s.customer_name}</td>
                <td className="px-4 py-2">
                  {new Date(s.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-2">${s.total_amount.toFixed(2)}</td>
                <td className="px-4 py-2">
                  <ul className="list-disc ml-4">
                    {s.items.map((item, i) => (
                      <li key={i}>
                        {item.name} × {item.quantity} (${item.price})
                        {products.find((p) => p.name === item.name)?.stock <=
                          0 && (
                          <span className="ml-2 text-red-600 font-semibold">
                            Out of stock!
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
