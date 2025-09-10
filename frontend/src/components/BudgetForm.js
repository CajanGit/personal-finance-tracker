import React, { useState, useContext } from "react";
import { addBudget } from "../api/budgets";
import { AuthContext } from "../context/AuthContext";

const BudgetForm = ({ refresh }) => {
  const { token } = useContext(AuthContext);
  const [budget, setBudget] = useState({ category: "", amount: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addBudget({ ...budget, amount: parseFloat(budget.amount) }, token);
    setBudget({ category: "", amount: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Category"
        value={budget.category}
        onChange={(e) => setBudget({ ...budget, category: e.target.value })}
        className="mr-2 border p-1"
      />
      <input
        type="number"
        placeholder="Amount"
        value={budget.amount}
        onChange={(e) => setBudget({ ...budget, amount: e.target.value })}
        className="mr-2 border p-1"
      />
      <button type="submit" className="bg-green-500 text-white px-2 py-1">Add Budget</button>
    </form>
  );
};

export default BudgetForm;
