import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatYAxis = (tickItem) => `₹${(tickItem / 1000).toFixed(0)}k`;

function OverdueTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 30,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={formatYAxis} />
        <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
        <defs>
          <linearGradient id="colorOverdue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF8042" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#FF8042" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="overdueAmount" stroke="#FF8042" fill="url(#colorOverdue)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default OverdueTrendChart;