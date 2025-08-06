import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// A set of colors for the pie slices
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1943'];

function PoCategoryDonutChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        {/* The Pie component creates the chart. innerRadius makes it a donut. */}
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={80}
          outerRadius={120}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
          nameKey="name"
          labelLine={false}
        >
          {/* This maps each data entry to a color */}
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default PoCategoryDonutChart;