// src/pages/Dashboard.js
import React from "react";
import TransactionList from "../components/TransactionList";
import BudgetList from "../components/BudgetList";
import ChartsDashboard from "../components/ChartsDashboard";

const Dashboard = () => (
  <div className="container mx-auto p-4">
    <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
    <TransactionList />
    <BudgetList />
    <ChartsDashboard />
  </div>
);

export default Dashboard;
