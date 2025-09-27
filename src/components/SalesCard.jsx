import React from "react";

export default function SalesCard({ title, value, icon }) {
  return (
    <div className="fade-in bg-white p-4 rounded shadow border border-accent-gold flex items-center gap-4 text-deep-purple font-serif">
      <div className="text-3xl text-accent-gold">{icon}</div>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}
