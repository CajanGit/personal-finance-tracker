import React, { useState, useEffect, useContext } from "react";
import { getTransactions, deleteTransaction } from "../api/transactions";
import { AuthContext } from "../context/AuthContext";

const TransactionList = () => {
  const { token } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const res = await getTransactions(token);
    setTransactions(res.data);
  };

  useEffect(() => { fetchTransactions(); }, [token]);

  const handleDelete = async (id) => {
    await deleteTransaction(id, token);
    fetchTransactions();
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl font-bold mb-2">Transactions</h2>
      <ul>
        {transactions.map((t) => (
          <li key={t.id} className="flex justify-between border-b py-1">
            <span>{t.type} - {t.category} - ${t.amount}</span>
            <button onClick={() => handleDelete(t.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
