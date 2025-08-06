import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const GrowthIndicator = ({ value }) => {
    const isPositive = value >= 0;
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', color: isPositive ? 'success.main' : 'error.main', justifyContent: 'flex-end' }}>
            {isPositive ? <ArrowUpwardIcon sx={{ fontSize: 16 }} /> : <ArrowDownwardIcon sx={{ fontSize: 16 }} />}
            <Typography variant="body2" sx={{ fontWeight: 'bold', ml: 0.5 }}>
                {Math.abs(value)}% MoM
            </Typography>
        </Box>
    );
};

const Sparkline = ({ data }) => {
    const chartData = data.map((val, index) => ({ x: index, y: val }));
    return (
        <ResponsiveContainer width="100%" height={60}>
            <AreaChart data={chartData}>
                <defs>
                    <linearGradient id="sparkline-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Area type="monotone" dataKey="y" stroke="#8884d8" strokeWidth={2} fill="url(#sparkline-gradient)" />
            </AreaChart>
        </ResponsiveContainer>
    );
};

function KPIBox({ title, kpiData, formatFn = (val) => val }) {
    if (!kpiData) {
        return <Paper sx={{ p: 2, height: '100%' }}>Loading...</Paper>;
    }
    
    return (
        <Paper sx={{ p: 2, height: '100%' }}>
            <Typography color="text.secondary" sx={{ mb: 1 }}>
                {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 2 }}>
                {formatFn(kpiData.value)}
            </Typography>
            <Grid container alignItems="center">
                <Grid item xs={8}>
                    {kpiData.sparkline && kpiData.sparkline.length > 0 ? <Sparkline data={kpiData.sparkline} /> : <Box sx={{height: '60px'}}/>}
                </Grid>
                <Grid item xs={4}>
                    <GrowthIndicator value={kpiData.growth} />
                </Grid>
            </Grid>
        </Paper>
    );
}

export default KPIBox;