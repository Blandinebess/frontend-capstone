import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function AnalyticsChart({ data, title }) {
  const chartData = {
    labels: data.map((item) => item.label),
    datasets: [
      {
        label: title,
        data: data.map((item) => item.value),
        backgroundColor: "#D4AF37", // accent gold
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#FDEFF2",
        titleColor: "#4B2E83",
        bodyColor: "#4B2E83",
        borderColor: "#D4AF37",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: { color: "#4B2E83", font: { family: "Playfair Display" } },
        grid: { display: false },
      },
      y: {
        ticks: { color: "#4B2E83", font: { family: "Playfair Display" } },
        grid: { color: "#F3E8FF" },
      },
    },
  };

  return (
    <div className="fade-in bg-white p-6 rounded-lg shadow-lg border border-accent-gold font-serif text-deep-purple">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <Bar data={chartData} options={options} />
    </div>
  );
}
