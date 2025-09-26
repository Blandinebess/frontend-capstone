export default function LowStockCard({ products }) {
  const lowStock = products.filter((p) => p.stock < 5);

  return (
    <div className="bg-blush p-4 rounded shadow font-elegant">
      <h3 className="text-xl text-royal font-bold mb-2">Low Stock</h3>
      {lowStock.length === 0 ? (
        <p className="text-green-600">All products are well stocked!</p>
      ) : (
        <ul className="list-disc pl-5 text-red-600">
          {lowStock.map((p, i) => (
            <li key={i}>
              {p.name} — {p.stock} left
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
