import { useState } from "react";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();

    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
      },
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  // Filtered expenses
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  // Total amount
  const totalAmount = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "Arial" }}>
      <h2>💰 Personal Expense Tracker</h2>

      {/* Add Expense */}
      <form onSubmit={addExpense}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>
        <button>Add</button>
      </form>

      {/* Filter */}
      <div style={{ marginTop: "20px" }}>
        <label>Filter: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>
      </div>

      {/* Expense List */}
      <ul style={{ padding: 0 }}>
        {filteredExpenses.length === 0 && (
          <p>No expenses found.</p>
        )}

        {filteredExpenses.map((expense) => (
          <li
            key={expense.id}
            style={{
              listStyle: "none",
              margin: "10px 0",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>
              {expense.title} - ₹{expense.amount} ({expense.category})
            </span>
            <button onClick={() => deleteExpense(expense.id)}>❌</button>
          </li>
        ))}
      </ul>

      {/* Total */}
      <h3>Total: ₹{totalAmount}</h3>
    </div>
  );
}
