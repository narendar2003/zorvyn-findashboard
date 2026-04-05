import React, { useState, useEffect } from "react";
import Charts from "./Charts";
import Transactions from "./Transaction";
import Insights from "./Insights";

const initialData = [
  { id: 1, date: "2024-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2024-04-02", amount: 1000, category: "Food", type: "expense" },
  { id: 3, date: "2024-04-03", amount: 2000, category: "Travel", type: "expense" },
  { id: 4, date: "2024-03-15", amount: 3000, category: "Salary", type: "income" },
  { id: 5, date: "2024-03-20", amount: 800, category: "Utilities", type: "expense" },
];

export default function Dashboard() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const totalIncome = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      <header className="header">
        <h1>Finance Dashboard</h1>
        <div className="controls">
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </header>

      <div className="summary-cards">
        <div className="card">
          <h3>Total Balance</h3>
          <p>₹{balance}</p>
        </div>
        <div className="card">
          <h3>Total Income</h3>
          <p>₹{totalIncome}</p>
        </div>
        <div className="card">
          <h3>Total Expenses</h3>
          <p>₹{totalExpense}</p>
        </div>
      </div>

      <Charts data={data} />

      <Insights data={data} />

      <Transactions data={data} setData={setData} role={role} />
    </div>
  );
}