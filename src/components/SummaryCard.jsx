import React from "react";

function SummaryCard({ title, value, icon }) {
  return (
    <div className="card fade-in flex items-center gap-4 text-deep-purple">
      <div className="text-3xl text-accent-gold">{icon}</div>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default SummaryCard;
