import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import '../css/EquityChart.css';

export default function EquityChart({ data }) {

  //  Custom Y-Axis values 
  function getCustomTicks(data) {
    if (!data || data.length === 0) return [0];

    // Store NAV and drawdown values
    const allVals = data.flatMap((d) => [d.nav, d.drawdown]);
    const min = Math.floor(Math.min(...allVals) / 20) * 20;
    const max = Math.ceil(Math.max(...allVals) / 100) * 100;
    const ticks = [];

    // Generate negative values (downward)
    for (let v = 0; v >= min; v -= 20) ticks.push(v); 

    // Generate positive values (upward)
    for (let v = 100; v <= max; v += 100) ticks.push(v); 

    // Ensure zero is included
    if (!ticks.includes(0)) ticks.push(0);
    return ticks.sort((a, b) => a - b);
  }

  // Converts YYYY-MM-DD to DD Mon YYYY
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }


  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const nav = payload.find((p) => p.dataKey === "nav");
      const drawdown = payload.find((p) => p.dataKey === "drawdown");

      return (
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
            padding: "10px",
          }}
        >
          <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
            {formatDate(label)}
          </div>
          {nav && (
            <div style={{ color: "#2563eb", marginBottom: "3px",fontWeight:600 }}>
              NAV: ₹{Number(nav.value).toLocaleString()}
            </div>
          )}
          {drawdown && (
            <div style={{ color: "#dc2626",fontWeight:600 }}>
              Drawdown: {Number(drawdown.value).toFixed(2)}%
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="equity-chart-container">
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" tick={false} axisLine={true} />
          <YAxis
            ticks={getCustomTicks(data)}
            domain={[
              (dataMin) => Math.floor(dataMin / 20) * 20,
              (dataMax) => Math.ceil(dataMax / 50) * 50,
            ]}
            axisLine={false}
            tick={{ fill: "#374151", fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 13, fontWeight: 500 }} />
          <Line
            type="linear"
            dataKey="nav"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            name="NAV"
          />
          <Line
            type="linear"
            dataKey="drawdown"
            stroke="#dc2626"
            strokeWidth={2}
            dot={false}
            name="Drawdown"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
