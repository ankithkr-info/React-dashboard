import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

export const fetchKPIs = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/kpis`);
    return response.data;
  } catch (error) {
    console.error("Error fetching KPIs:", error);
    return null;
  }
};

export const fetchTopVendors = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/top-vendors`);
    return response.data;
  } catch (error) {
    console.error("Error fetching top vendors data:", error);
    return [];
  }
};

export const fetchInvoiceStatusData = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/charts/invoice-status-distribution`);
      return response.data;
    } catch (error) {
      console.error("Error fetching invoice status data:", error);
      return [];
    }
};

export const fetchPoCategoryData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/po-category-distribution`);
    return response.data;
  } catch (error) {
    console.error("Error fetching PO category data:", error);
    return [];
  }
};

export const fetchInsights = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/insights`);
    return response.data;
  } catch (error) {
    console.error("Error fetching insights data:", error);
    return [];
  }
};

export const fetchAgingData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/tables/aging-bucket`);
    return response.data;
  } catch (error) {
    console.error("Error fetching aging data:", error);
    return [];
  }
};

export const fetchMonthlyTrendData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/monthly-trend`);
    return response.data;
  } catch (error) {
    console.error("Error fetching monthly trend data:", error);
    return [];
  }
};

export const fetchOverdueTrendData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/overdue-trend`);
    return response.data;
  } catch (error) {
    console.error("Error fetching overdue trend data:", error);
    return [];
  }
};

export const fetchVendorPerformanceData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/vendor-performance`);
    return response.data;
  } catch (error) {
    console.error("Error fetching vendor performance data:", error);
    return [];
  }
};

export const fetchRadarChartData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/charts/invoice-radar`);
    return response.data;
  } catch (error) {
    console.error("Error fetching radar chart data:", error);
    return [];
  }
};