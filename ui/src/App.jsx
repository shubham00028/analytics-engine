import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { ShieldCheck, Zap, Layers, Briefcase, DollarSign } from "lucide-react";
import "./App.css";
import { fa } from "@faker-js/faker";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("http://localhost:4000/api/analytics")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching analytics:", err));
  }, []);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Querying 50,000 Cloud Records...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-conatiner">
      <header className="dashboard-header">
        <div className="logo-group">
          <ShieldCheck className="icon-logo" />
          <h1>Enterprise Analytics Engine</h1>
        </div>
        <div className="performance-badge">
          <Zap className="icon-zap" />
          <span>
            DV Compute Time: <strong>{data.executionTime}ms</strong>
          </span>
        </div>
      </header>

      <section className="metrics-grid">
        <div className="metric-card">
          <Layers className="card-icon" />
          <div>
            <h3>Total DataBase Records</h3>
            <p>50,000 Documents</p>
          </div>
        </div>
      </section>

      <main className="charts-grid">
        <div className="chart-card">
          <div className="card-header">
            <DollarSign className="chart-title-icon" />
            <h2>Expenses by Operational Category</h2>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={data.byCategory}
                margin={{ top: 20, right: 10, left: 80, bottom: 10 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(0,0,0,0.05)"
                />
                <XAxis
                  dataKey="_id"
                  stroke="#64a3b8"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={formatCurrency}
                  width={100}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), "Total Spent"]}
                />
                <Bar dataKey="totalSpent" fill="#3b82f6" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="card-header">
            <Briefcase className="chart-title-icon" />
            <h2>Expenses by Operational Department</h2>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={data.byDepartment}
                margin={{ top: 20, right: 10, left: 80, bottom: 10 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(0,0,0,0.05)"
                />
                <XAxis
                  dataKey="_id"
                  stroke="#64a3b8"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={formatCurrency}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), "Total Spent"]}
                />
                <Bar dataKey="totalSpent" fill="#10b981" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
