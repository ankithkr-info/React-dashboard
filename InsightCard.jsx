import React from 'react';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

const getSeverity = (type) => {
  if (!type) return 'info';
  
  switch (type.toLowerCase()) {
    case 'risk':
      return 'error';
    case 'opportunity':
      return 'success';
    case 'trend':
      return 'info';
    case 'warning':
      return 'warning';
    default:
      return 'info';
  }
};

function InsightCard({ Type, Title, Description }) {
  const renderableText = (value) => {
    if (value === null || typeof value === 'undefined') {
      return '';
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return String(value);
  };

  return (
    <Alert severity={getSeverity(Type)} sx={{ width: '100%', height: '100%' }}>
      <AlertTitle>{renderableText(Title)}</AlertTitle>
      {renderableText(Description)}
    </Alert>
  );
}

export default InsightCard;