import SalesCard from "./SalesCard";
import {
  FaDollarSign,
  FaReceipt,
  FaUserFriends,
  FaBoxOpen,
} from "react-icons/fa";

export default function SalesSummary({
  summary,
  topProducts,
  recentCustomers,
}) {
  const topProduct = topProducts?.[0]?.name || "N/A";
  const customerCount = recentCustomers?.length || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <SalesCard
        title="Total Sales"
        value={summary?.total_sales || 0}
        icon={<FaReceipt />}
      />
      <SalesCard
        title="Total Revenue"
        value={`$${summary?.total_revenue?.toFixed(2) || "0.00"}`}
        icon={<FaDollarSign />}
      />
      <SalesCard title="Top Product" value={topProduct} icon={<FaBoxOpen />} />
      <SalesCard
        title="Recent Customers"
        value={customerCount}
        icon={<FaUserFriends />}
      />
    </div>
  );
}
