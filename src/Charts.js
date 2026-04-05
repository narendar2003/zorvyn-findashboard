import React from "react";
import { PieChart, Pie, Cell, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";

export default function Charts({ data }) {
  const categoryData = [];
  data.forEach((item) => {
    if (item.type === "expense") {
      const existing = categoryData.find(c => c.name === item.category);
      if (existing) {
        existing.value += item.amount;
      } else {
        categoryData.push({ name: item.category, value: item.amount });
      }
    }
  });

  // Balance trend over time
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  const balanceTrend = [];
  let runningBalance = 0;
  sortedData.forEach((t) => {
    runningBalance += t.type === "income" ? t.amount : -t.amount;
    balanceTrend.push({ date: t.date, balance: runningBalance });
  });

  return (
    <div className="charts">
      <div className="chart-section">
        <h2>Spending by Category</h2>
        <PieChart width={300} height={300}>
          <Pie
            data={categoryData}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {categoryData.map((entry, index) => (
              <Cell key={index} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      <div className="chart-section">
        <h2>Balance Trend</h2>
        <LineChart width={400} height={300} data={balanceTrend}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="balance" stroke="#8884d8" />
        </LineChart>
      </div>
    </div>
  );
}