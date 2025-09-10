import React, { useState, useContext } from "react";
import { addTransaction } from "../api/transactions";
import { AuthContext } from "../context/AuthContext";

const TransactionForm = ({ refresh }) => {
  const { token } = useContext(AuthContext);
  const [transaction, setTransaction] = useState({ type: "expense", category: "", amount: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addTransaction({ ...transaction, amount: parseFloat(transaction.amount) }, token);
    setTransaction({ type: "expense", category: "", amount: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <select
        value={transaction.type}
        onChange={(e) => setTransaction({ ...transaction, type: e.target.value })}
        className="mr-2 border p-1"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input
        type="text"
        placeholder="Category"
        value={transaction.category}
        onChange={(e) => setTransaction({ ...transaction, category: e.target.value })}
        className="mr-2 border p-1"
      />
      <input
        type="number"
        placeholder="Amount"
        value={transaction.amount}
        onChange={(e) => setTransaction({ ...transaction, amount: e.target.value })}
        className="mr-2 border p-1"
      />
      <button type="submit" className="bg-blue-500 text-white px-2 py-1">Add</button>
    </form>
  );
};

export default TransactionForm;
