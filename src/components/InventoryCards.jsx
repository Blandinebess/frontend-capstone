export default function InventoryCards({
  valueCard,
  topProducts,
  lowStock,
  salesSummary,
  recentCustomers,
}) {
  const safeTopProducts = Array.isArray(topProducts) ? topProducts : [];
  const safeLowStock = Array.isArray(lowStock) ? lowStock : [];
  const safeRecentCustomers = Array.isArray(recentCustomers)
    ? recentCustomers
    : [];

  const totalUnitsSold = safeTopProducts.reduce(
    (sum, p) => sum + (p.units_sold || 0),
    0
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
      {/* 💰 Total Inventory Value */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold">
        <h3 className="text-lg font-semibold text-deep-purple">Total Value</h3>
        <p className="text-gray-700 text-xl font-bold">
          ${Number(valueCard?.total_value || 0).toFixed(2)}
        </p>
      </div>

      {/* 📦 Total Units Sold */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold">
        <h3 className="text-lg font-semibold text-deep-purple">Units Sold</h3>
        <p className="text-gray-700 text-xl font-bold">{totalUnitsSold}</p>
      </div>

      {/* 🧾 Total Sales Revenue */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold">
        <h3 className="text-lg font-semibold text-deep-purple">
          Sales Revenue
        </h3>
        <p className="text-gray-700 text-xl font-bold">
          ${Number(salesSummary?.total_revenue || 0).toFixed(2)}
        </p>
      </div>

      {/* 🏆 Top 5 Sold Products */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold col-span-1 md:col-span-2">
        <h3 className="text-lg font-semibold text-deep-purple">Top 5 Sold</h3>
        <ul className="text-gray-700 list-disc ml-4 mt-2 space-y-1">
          {safeTopProducts.length > 0 ? (
            safeTopProducts.map((p) => (
              <li key={p.product_id}>
                {p.name}{" "}
                <span className="text-sm text-gray-500">
                  ({p.units_sold} sold)
                </span>
              </li>
            ))
          ) : (
            <li className="italic text-gray-400">No sales yet</li>
          )}
        </ul>
      </div>

      {/* 🚨 Low Stock Alerts */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold">
        <h3 className="text-lg font-semibold text-deep-purple">Low Stock</h3>
        <ul className="text-red-600 list-disc ml-4 mt-2 space-y-1">
          {safeLowStock.length > 0 ? (
            safeLowStock.map((p) => (
              <li key={p.product_id}>
                {p.name}{" "}
                <span className="text-sm text-red-400">({p.stock} left)</span>
              </li>
            ))
          ) : (
            <li className="italic text-gray-400">All stocked well</li>
          )}
        </ul>
      </div>

      {/* 👥 Recent Customers */}
      <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold col-span-1 md:col-span-2">
        <h3 className="text-lg font-semibold text-deep-purple">
          Recent Customers
        </h3>
        <ul className="text-gray-700 list-disc ml-4 mt-2 space-y-1">
          {safeRecentCustomers.length > 0 ? (
            safeRecentCustomers.map((c) => (
              <li key={c.customer_id}>
                {c.name}{" "}
                <span className="text-sm text-gray-500">({c.email})</span>
              </li>
            ))
          ) : (
            <li className="italic text-gray-400">No recent customers</li>
          )}
        </ul>
      </div>
    </div>
  );
}
