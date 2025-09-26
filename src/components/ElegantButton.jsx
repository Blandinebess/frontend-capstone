export default function ElegantButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-royal text-white px-4 py-2 rounded shadow hover:bg-gold hover:text-royal transition"
    >
      {children}
    </button>
  );
}
