export default function TopProductsCard({ products }) {
  const top = [...products].sort((a, b) => b.stock - a.stock).slice(0, 3);

  return (
    <div className="bg-white p-4 rounded shadow font-elegant">
      <h3 className="text-xl text-royal font-bold mb-2">Top Products</h3>
      <ul className="list-disc pl-5 text-gold">
        {top.map((p, i) => (
          <li key={i}>
            {p.name} — {p.stock} in stock
          </li>
        ))}
      </ul>
    </div>
  );
}
