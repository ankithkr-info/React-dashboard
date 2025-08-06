import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Box from '@mui/material/Box';

// Define the columns for the data grid
const columns = [
  { field: 'InvoiceNumber', headerName: 'Invoice #', width: 150 },
  { field: 'VendorName', headerName: 'Vendor Name', flex: 1, minWidth: 200 },
  { 
    field: 'Amount', 
    headerName: 'Amount', 
    width: 150,
    type: 'number',
    valueFormatter: (value) => `₹${value.toLocaleString('en-IN')}`
  },
  { field: 'DueDate', headerName: 'Due Date', width: 130, type: 'date', valueGetter: (value) => new Date(value) },
  { field: 'DaysOverdue', headerName: 'Days Overdue', width: 150, type: 'number' },
  { field: 'AgingBucket', headerName: 'Aging Bucket', width: 150 },
];

function AgingBucketTable({ data }) {
  // The DataGrid component needs a unique 'id' for each row.
  // We'll use the InvoiceNumber for this purpose.
  const rows = data.map(row => ({
    ...row,
    id: row.InvoiceNumber
  }));

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        autoHeight
      />
    </Box>
  );
}

export default AgingBucketTable;