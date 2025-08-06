// src/charts/TopVendorsChart.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Helper to format ticks on the Y-axis
const formatYAxis = (tickItem) => {
  return `₹${(tickItem / 1000).toFixed(0)}k`;
};

function TopVendorsChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" angle={-15} textAnchor="end" height={60} interval={0} />
        <YAxis tickFormatter={formatYAxis} />
        <Tooltip formatter={(value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} />
        <Legend />
        <Bar dataKey="amount" fill="#8884d8" name="Total Amount" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default TopVendorsChart;