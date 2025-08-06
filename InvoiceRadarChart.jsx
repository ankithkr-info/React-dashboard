// src/charts/InvoiceRadarChart.jsx
import React from 'react';
import { Radar, RadarChart, PolarGrid, Legend, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

// Get the names of the vendors from the first data point
const vendorKeys = (data) => {
    if (!data || data.length === 0) return [];
    return Object.keys(data[0]).filter(key => key !== 'metric');
};

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe'];

function InvoiceRadarChart({ data }) {
    const vendors = vendorKeys(data);

    return (
        <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                {vendors.map((vendor, index) => (
                    <Radar 
                        key={vendor}
                        name={vendor} 
                        dataKey={vendor} 
                        stroke={COLORS[index % COLORS.length]} 
                        fill={COLORS[index % COLORS.length]} 
                        fillOpacity={0.6} 
                    />
                ))}
                <Legend />
            </RadarChart>
        </ResponsiveContainer>
    );
}

export default InvoiceRadarChart;