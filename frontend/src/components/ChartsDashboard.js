import React, { useState, useEffect, useContext } from "react";
import { getTransactions } from "../api/transactions";
import { AuthContext } from "../context/AuthContext";
import { Pie, Line } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const ChartsDashboard = () => {
  const { token } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getTransactions(token);
      setTransactions(res.data);
    };
    fetch();
  }, [token]);

  // Pie chart: spending by category
  const categories = {};
  transactions.forEach(t => {
    if(t.type === "expense") categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

  const pieData = {
    labels: Object.keys(categories),
    datasets: [{ data: Object.values(categories), backgroundColor: ['#f87171','#fbbf24','#34d399','#60a5fa','#a78bfa'] }]
  };

  // Line chart: income vs expenses over time
  const dates = {};
  transactions.forEach(t => {
    const date = new Date(t.date)})}
