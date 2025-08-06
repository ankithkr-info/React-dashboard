import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

// Component Imports
import KPIBox from '../components/KPIBox';
import InsightCard from '../components/InsightCard';
import AgingBucketTable from '../components/AgingBucketTable';

// Chart Imports
import TopVendorsChart from '../charts/TopVendorsChart';
// import InvoiceStatusPieChart from '../charts/InvoiceStatusPieChart';
import MonthlyTrendChart from '../charts/MonthlyTrendChart';
import OverdueTrendChart from '../charts/OverdueTrendChart';
import VendorPerformanceScatterPlot from '../charts/VendorPerformanceScatterPlot';
import InvoiceRadarChart from '../charts/InvoiceRadarChart';

// Service Imports
import { 
  fetchKPIs, 
  fetchTopVendors, 
  fetchInvoiceStatusData,
  fetchPoCategoryData, 
  fetchInsights,
  fetchAgingData, 
  fetchMonthlyTrendData, 
  fetchOverdueTrendData,
  fetchVendorPerformanceData, 
  fetchRadarChartData 
} from '../services/apiService';

function DashboardPage() {
    const [kpis, setKpis] = useState(null);
    const [topVendorsData, setTopVendorsData] = useState([]);
    const [invoiceStatusData, setInvoiceStatusData] = useState([]);
    const [poCategoryData, setPoCategoryData] = useState([]);
    const [insights, setInsights] = useState([]);
    const [agingData, setAgingData] = useState([]);
    const [monthlyTrendData, setMonthlyTrendData] = useState([]);
    const [overdueTrendData, setOverdueTrendData] = useState([]);
    const [vendorPerformanceData, setVendorPerformanceData] = useState([]);
    const [radarChartData, setRadarChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const [
                kpiData, 
                vendorsData, 
                statusData,
                poData, 
                insightsData, 
                agingTableData, 
                trendData, 
                overdueData, 
                performanceData, 
                radarData
            ] = await Promise.all([
                fetchKPIs(),
                fetchTopVendors(),
                fetchInvoiceStatusData(),
                fetchPoCategoryData(),
                fetchInsights(),
                fetchAgingData(),
                fetchMonthlyTrendData(),
                fetchOverdueTrendData(),
                fetchVendorPerformanceData(),
                fetchRadarChartData()
            ]);
            setKpis(kpiData);
            setTopVendorsData(vendorsData);
            setInvoiceStatusData(statusData);
            setPoCategoryData(poData);
            setInsights(insightsData);
            setAgingData(agingTableData);
            setMonthlyTrendData(trendData);
            setOverdueTrendData(overdueData);
            setVendorPerformanceData(performanceData);
            setRadarChartData(radarData);
            setLoading(false);
        };
        loadData();
    }, []);

    const formatNumber = (num) => num?.toLocaleString('en-IN');
    const formatCurrency = (num) => `₹${formatNumber(num)}`;

    if (loading || !kpis) {
        return <Container><Typography>Loading Dashboard...</Typography></Container>;
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
                Vendor Invoice Dashboard
            </Typography>

            <Grid container spacing={3}>
                {/* KPI Boxes */}
                <Grid item xs={12} sm={6} md={4} lg={2.4}><KPIBox title="Total Invoiced" kpiData={kpis.total_invoiced} formatFn={formatCurrency} /></Grid>
                <Grid item xs={12} sm={6} md={4} lg={2.4}><KPIBox title="Total Paid" kpiData={kpis.total_paid} formatFn={formatCurrency} /></Grid>
                <Grid item xs={12} sm={6} md={4} lg={2.4}><KPIBox title="Overdue Amount" kpiData={kpis.overdue_amount} formatFn={formatCurrency} /></Grid>
                <Grid item xs={12} sm={6} md={6} lg={2.4}><KPIBox title="# of Invoices" kpiData={kpis.invoices_count} formatFn={formatNumber} /></Grid>
                <Grid item xs={12} sm={6} md={6} lg={2.4}><KPIBox title="# of Vendors" kpiData={kpis.vendors_count} formatFn={formatNumber} /></Grid>
                
                {/* Main Charts */}
                <Grid item xs={12} lg={8}>
                    <Paper sx={{ p: 2, height: '480px' }}>
                        <Typography variant="h6" component="h3" gutterBottom>Top 10 Vendors by Invoice Amount</Typography>
                        <TopVendorsChart data={topVendorsData} />
                    </Paper>
                </Grid>
                <Grid item xs={12} lg={4}>
                    <Paper sx={{ p: 2, height: '480px' }}>
                        <Typography variant="h6" component="h3" gutterBottom>Invoice Status</Typography>
                        <InvoiceStatusPieChart data={invoiceStatusData} />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}

export default DashboardPage;