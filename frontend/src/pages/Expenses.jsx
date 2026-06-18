import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Expense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);

  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || []
  );

  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  }, [darkMode]);

  const addTransaction = () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setTransactions(
        transactions.map((item) =>
          item.id === editId
            ? {
                ...item,
                title,
                amount: Number(amount),
                category,
                type,
              }
            : item
        )
      );

      setEditId(null);
    } else {
      const newTransaction = {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
        type,
        date: new Date().toLocaleString(),
      };

      setTransactions([...transactions, newTransaction]);
    }

    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (item) => item.id !== id
      )
    );
  };

  const editTransaction = (item) => {
    setTitle(item.title);
    setAmount(item.amount);
    setCategory(item.category);
    setType(item.type);
    setEditId(item.id);
  };

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;
  const chartData = [
  {
    name: "Income",
    value: totalIncome,
  },
  {
    name: "Expense",
    value: totalExpense,
  },
];

const COLORS = [
  "#00C49F",
  "#FF4D4F",
];

const categoryExpenses = transactions
  .filter((item) => item.type === "expense")
  .reduce((acc, item) => {
    acc[item.category] =
      (acc[item.category] || 0) + item.amount;
    return acc;
  }, {});
  const budget = 50000;

  const filteredTransactions = transactions.filter(
    (item) => {
      const matchSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "all"
          ? true
          : item.type === filter;

      return matchSearch && matchFilter;
    }
  );

  const exportData = () => {
    const data =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(
        JSON.stringify(transactions)
      );

    const link =
      document.createElement("a");

    link.href = data;
    link.download = "expenses.json";
    link.click();
  };

  const resetAll = () => {
    if (
      window.confirm(
        "Delete all transactions?"
      )
    ) {
      localStorage.removeItem(
        "transactions"
      );
      setTransactions([]);
    }
  };

  return (
  <div className={`expense-dashboard ${darkMode ? "dark" : ""}`}>

    {/* Sidebar */}

    <div className="sidebar">

      <div>

        <div className="logo">
          💰 HIMKA
        </div>

        <ul>
          <li>🏠 Dashboard</li>
          <li>📝 Tasks</li>
          <li>☁️ Weather</li>
          <li className="active">
            💵 Expenses
          </li>
          <li>👤 Profile</li>
        </ul>

      </div>

      <div className="profile-box">
        <div className="avatar">
          H
        </div>

        <div>
          <strong>Himanshu</strong>
          <p>Expense Manager</p>
        </div>
      </div>

    </div>

    {/* Main */}

    <div className="main-content">

      <div className="header-section">
  <div>
    <h1 className="main-title">
      Financial Dashboard
    </h1>

    <p className="subtitle">
      Track your income, expenses and savings
    </p>
  </div>
</div>
        <button
          className="dark-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "☀ Light Mode"
            : "🌙 Dark Mode"}
        </button>

        <div className="stats">

          <div className="card income">
            <h3>Income</h3>
            <h2>₹{totalIncome}</h2>
          </div>

          <div className="card expense">
            <h3>Expense</h3>
            <h2>₹{totalExpense}</h2>
          </div>

          <div className="card balance">
            <h3>Balance</h3>
            <h2>₹{balance}</h2>
          </div>

          <div className="card">
            <h3>Total</h3>
            <h2>{transactions.length}</h2>
          </div>

        </div>

        <div className="form">

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
          >
            <option value="expense">
              Expense
            </option>

            <option value="income">
              Income
            </option>
          </select>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Salary</option>
            <option>Health</option>
            <option>Education</option>
          </select>

          <button
            onClick={addTransaction}
          >
            {editId
              ? "Update"
              : "Add Transaction"}
          </button>

        </div>

        <input
          type="text"
          className="search"
          placeholder="Search transaction..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="search"
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option value="all">
            All
          </option>

          <option value="income">
            Income
          </option>

          <option value="expense">
            Expense
          </option>
        </select>

        <div className="actions">

          <button
            onClick={exportData}
          >
            Export Data
          </button>

          <button
            onClick={resetAll}
          >
            Reset All
          </button>

        </div>
        <h2>📊 Summary</h2>

<div className="summary-grid">

  <div className="summary-card">
    Income Transactions
    <h3>
      {
        transactions.filter(
          (t) => t.type === "income"
        ).length
      }
    </h3>
  </div>

  <div className="summary-card">
    Expense Transactions
    <h3>
      {
        transactions.filter(
          (t) => t.type === "expense"
        ).length
      }
    </h3>
  </div>

</div>

<h2>📈 Expense Analytics</h2>

<div className="chart-box">
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={chartData}
        dataKey="value"
        outerRadius={100}
        label
      >
        {chartData.map((entry, index) => (
          <Cell
            key={index}
            fill={COLORS[index]}
          />
        ))}
      </Pie>

      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
</div>

<h2>💸 Category Expenses</h2>

<div className="category-grid">
  {Object.entries(categoryExpenses).map(
    ([cat, amt]) => (
      <div className="category-card" key={cat}>
        <h3>{cat}</h3>
        <p>₹{amt}</p>
      </div>
    )
  )}
</div>

<h2>🎯 Budget Tracker</h2>

<div className="budget-box">
  <div
    className="budget-fill"
    style={{
      width: `${Math.min(
        (totalExpense / budget) * 100,
        100
      )}%`,
    }}
  />
</div>

<p>
  ₹{totalExpense} / ₹{budget}
</p>

{totalExpense > budget && (
  <div className="budget-alert">
    ⚠ Budget Limit Exceeded!
  </div>
)}

  

        <h2>
          📜 Transaction History
        </h2>

        {filteredTransactions
          .slice()
          .reverse()
          .map((item) => (
            <div
              key={item.id}
              className="transaction"
            >
              <div>
                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.category}
                </p>

                <small>
                  {item.date}
                </small>
              </div>

              <div>
                <h3
                  style={{
                    color:
                      item.type ===
                      "income"
                        ? "lime"
                        : "red",
                  }}
                >
                  {item.type ===
                  "income"
                    ? "+"
                    : "-"}
                  ₹{item.amount}
                </h3>

                <button
                  onClick={() =>
                    editTransaction(
                      item
                    )
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteTransaction(
                      item.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

            </div>
    </div>
  );
}

export default Expense;