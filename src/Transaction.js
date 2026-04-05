import React, { useState } from "react";

export default function Transactions({ data, setData, role }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");

  let filtered = data.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase()) &&
    (filterType === "all" || t.type === filterType)
  );

  filtered.sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (sortBy === "date") {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }
    if (sortOrder === "asc") {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const addTransaction = () => {
    const newItem = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      amount: Math.floor(Math.random() * 5000) + 500,
      category: ["Food", "Travel", "Utilities", "Entertainment"][Math.floor(Math.random() * 4)],
      type: Math.random() > 0.5 ? "income" : "expense",
    };
    setData([...data, newItem]);
  };

  const deleteTransaction = (id) => {
    setData(data.filter(t => t.id !== id));
  };

  const editTransaction = (id) => {
    // Simple edit: toggle type for demo
    setData(data.map(t => t.id === id ? { ...t, type: t.type === "income" ? "expense" : "income" } : t));
  };

  return (
    <div className="transactions">
      <h2>Transactions</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="category">Category</option>
        </select>
        <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
          {sortOrder === "asc" ? "↑" : "↓"}
        </button>
        {role === "admin" && (
          <button onClick={addTransaction}>Add Transaction</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td className={t.type}>{t.type}</td>
                {role === "admin" && (
                  <td>
                    <button onClick={() => editTransaction(t.id)}>Edit</button>
                    <button onClick={() => deleteTransaction(t.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}