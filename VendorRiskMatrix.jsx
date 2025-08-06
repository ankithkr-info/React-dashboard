import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="custom-tooltip" style={{ backgroundColor: 'white', padding: '10px', border: '1px solid #ccc' }}>
        <p style={{ margin: 0 }}><strong>{data.VendorName}</strong></p>
        <p style={{ margin: 0, color: '#8884d8' }}>Avg. Days to Pay: {data.avgDaysToPay}</p>
        <p style={{ margin: 0, color: '#82ca9d' }}>Overdue Invoices: {data.overduePercentage}%</p>
        <p style={{ margin: 0, color: '#ffc658' }}>Total Amount: {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(data.totalAmount)}</p>
      </div>
    );
  }
  return null;
};

function VendorRiskMatrix({ data }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <ScatterChart
        margin={{
          top: 20,
          right: 20,
          bottom: 40,
          left: 40,
        }}
      >
        <CartesianGrid />
        <XAxis type="number" dataKey="avgDaysToPay" name="Avg. Days to Pay" unit=" days">
            <Label value="Average Days to Pay (Lower is Better)" offset={-25} position="insideBottom" />
        </XAxis>
        <YAxis type="number" dataKey="overduePercentage" name="Overdue %" unit="%">
            <Label value="Overdue Invoices % (Lower is Better)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
        </YAxis>
        <ZAxis type="number" dataKey="totalAmount" range={[60, 1000]} name="Total Amount" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
        <Legend verticalAlign="top" height={36}/>
        <Scatter name="Vendors" data={data} fill="#8884d8" shape="circle" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export default VendorRiskMatrix;