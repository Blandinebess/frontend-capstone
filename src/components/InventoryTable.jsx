export default function InventoryTable({ products, onEdit, onDelete }) {
  return (
    <table className="w-full bg-white shadow rounded font-elegant">
      <thead className="bg-royal text-white">
        <tr>
          <th className="p-2">Name</th>
          <th className="p-2">Stock</th>
          <th className="p-2">Price</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, i) => (
          <tr key={i} className="text-center border-t">
            <td className="p-2">{product.name}</td>
            <td className="p-2">{product.stock}</td>
            <td className="p-2">${product.price.toFixed(2)}</td>
            <td className="p-2 space-x-2">
              <button
                onClick={() => onEdit(product)}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(product.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
