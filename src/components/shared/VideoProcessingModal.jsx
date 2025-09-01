import React from 'react';
import { Modal, Box, Typography, Button } from '@mui/material';

const VideoProcessingModal = ({
  open,
  videoProcessingResponse,
  videoProcessingLoading,
  uploadedVideoData,
  onProcessVideos,
  onClose
}) => {
  return (
    <Modal
      open={open}
      onClose={() => {}} // Prevent closing by clicking outside or escape key
      disableEscapeKeyDown
      disableBackdropClick
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          maxWidth: '500px',
          width: '100%',
          bgcolor: 'background.paper',
          borderRadius: 3,
          boxShadow: '0 8px 16px rgba(0,0,0,0.12)',
          p: 3,
          textAlign: 'center',
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Box component="img" src="/uploadvideo.png" alt="video processing" sx={{ width: 64, height: 64, mb: 2 }} />
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, color: '#0F0F10' }}>
            Video Upload Complete!
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
            Your videos have been successfully uploaded. Now you need to process them to make them available for analysis.
          </Typography>
        </Box>

        {videoProcessingResponse ? (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ color: videoProcessingResponse.type === 'success' ? '#2E7D32' : '#D32F2F', mb: 1 }}>
              {videoProcessingResponse.type === 'success' ? 'Processing Complete!' : 'Processing Failed'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {videoProcessingResponse.message}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Click the button below to start processing your uploaded videos.
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          {!videoProcessingResponse && (
            <Button
              variant="contained"
              color="primary"
              onClick={onProcessVideos}
              disabled={videoProcessingLoading}
              sx={{ minWidth: 150 }}
            >
              {videoProcessingLoading ? 'Processing...' : 'Process Videos'}
            </Button>
          )}
          
          {videoProcessingResponse && (
            <Button
              variant="contained"
              color="primary"
              onClick={onClose}
              sx={{ minWidth: 150 }}
            >
              Close
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default VideoProcessingModal;
