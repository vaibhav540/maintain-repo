import React from 'react';
import { Snackbar, Alert } from '@mui/material';

const Notification = ({ notification, onClose }) => {
  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={notification.duration}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      sx={{ zIndex: 1500 }}
    >
      <Alert
        onClose={onClose}
        severity={notification.severity}
        variant="filled"
        sx={{
          width: '100%',
          '&.MuiAlert-filledSuccess': {
            backgroundColor: '#2E7D32', // Green for success
            color: '#ffffff',
          },
          '&.MuiAlert-filledError': {
            backgroundColor: '#D32F2F', // Red for error/failure
            color: '#ffffff',
          },
        }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

export default Notification;
