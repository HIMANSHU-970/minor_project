import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function HabitChart({ habits }) {
  const data = habits.map((h) => ({
    name: h.name,
    streak: h.streak,
  }));

  return (
    <div className="chart-box">
      <h2>📊 Habit Analytics</h2>

      <LineChart width={500} height={300} data={data}>
        <CartesianGrid stroke="#444" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="streak" stroke="#00ff88" />
      </LineChart>
    </div>
  );
}

export default HabitChart;