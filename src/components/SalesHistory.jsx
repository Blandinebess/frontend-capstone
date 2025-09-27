import { useEffect, useState } from "react";
import { get } from "../lib/api";

export default function SalesHistory() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    get("/inventory/sales").then(setSales);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Sales History</h2>
      <table className="min-w-full bg-white border border-gold rounded shadow">
        <thead className="bg-purple-100 text-purple-800">
          <tr>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Customer</th>
            <th className="px-4 py-2">Product</th>
            <th className="px-4 py-2">Quantity</th>
            <th className="px-4 py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {sales.length > 0 ? (
            sales.map((s) => (
              <tr key={s.sale_id} className="border-t">
                <td className="px-4 py-2">
                  {new Date(s.sale_date).toLocaleString()}
                </td>
                <td className="px-4 py-2">{s.customer_name}</td>
                <td className="px-4 py-2">{s.product_name}</td>
                <td className="px-4 py-2">{s.quantity}</td>
                <td className="px-4 py-2">${s.total_price.toFixed(2)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-gray-400 italic py-6">
                No sales recorded yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
