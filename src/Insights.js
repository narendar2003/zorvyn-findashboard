import React from "react";

export default function Insights({ data }) {
  const expenses = data.filter((t) => t.type === "expense");

  // Highest spending category
  const categoryTotals = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const highestCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b, ""
  );

  // Monthly comparison
  const monthlyData = {};
  data.forEach((t) => {
    const month = t.date.slice(0, 7); // YYYY-MM
    if (!monthlyData[month]) monthlyData[month] = { income: 0, expense: 0 };
    monthlyData[month][t.type] += t.amount;
  });

  const months = Object.keys(monthlyData).sort();
  const currentMonth = months[months.length - 1];
  const previousMonth = months[months.length - 2];

  const currentNet = (monthlyData[currentMonth]?.income || 0) - (monthlyData[currentMonth]?.expense || 0);
  const previousNet = previousMonth ? (monthlyData[previousMonth]?.income || 0) - (monthlyData[previousMonth]?.expense || 0) : 0;

  return (
    <div className="insights">
      <h2>Insights</h2>
      <div className="insight-cards">
        <div className="insight-card">
          <h3>Highest Spending Category</h3>
          <p>{highestCategory || "No expenses"} - ₹{categoryTotals[highestCategory] || 0}</p>
        </div>
        <div className="insight-card">
          <h3>Monthly Comparison</h3>
          <p>Current: ₹{currentNet} {previousMonth ? `(Prev: ₹${previousNet})` : ""}</p>
        </div>
      </div>
    </div>
  );
}