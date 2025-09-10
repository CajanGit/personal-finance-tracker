import React, { useState, useEffect, useContext } from "react";
import { getBudgets, deleteBudget } from "../api/budgets";
import { AuthContext } from "../context/AuthContext";

const BudgetList = () => {
  const { token } = useContext(AuthContext);
  const [budgets, setBudgets] = useState([]);

  const fetchBudgets = async () => {
    const res = await getBudgets(token);
    setBudgets(res.data);
  };

  useEffect(() => { fetchBudgets(); }, [token]);

  const handleDelete = async (id) => {
    await deleteBudget(id, token);
    fetchBudgets();
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl font-bold mb-2">Budgets</h2>
      <ul>
        {budgets.map((b) => (
          <li key={b.id} className="flex justify-between border-b py-1">
            <span>{b.category} - ${b.amount}</span>
            <button onClick={() => handleDelete(b.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BudgetList;
