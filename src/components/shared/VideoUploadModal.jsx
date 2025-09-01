import React from 'react';
import {
  Modal,
  Box,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Chip
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const VideoUploadModal = ({
  open,
  videoSelectedFiles,
  videoFolderName,
  videoFileName,
  videoUploading,
  videoUploadResponse,
  videoSignedUrls,
  onFolderNameChange,
  onFileNameChange,
  onFileSelect,
  onUpload,
  onClose,
  onReset
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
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
          maxWidth: '800px',
          width: '100%',
          maxHeight: '90vh',
          bgcolor: 'background.paper',
          borderRadius: 3,
          boxShadow: '0 8px 16px rgba(0,0,0,0.12)',
          p: 3,
          overflow: 'auto',
        }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#0F0F10' }}>
            Upload Video Files
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* File Selection */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
            Select Video Files
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
            <Button
              variant="outlined"
              component="label"
              startIcon={<CloudUploadIcon />}
              onClick={onFileSelect}
              sx={{ minWidth: 150 }}
            >
              Choose Files
            </Button>
            <Typography variant="body2" color="text.secondary">
              {videoSelectedFiles.length > 0 ? `${videoSelectedFiles.length} file(s) selected` : 'No files selected'}
            </Typography>
          </Box>
        </Box>

        {/* Folder and File Name Inputs */}
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Folder Name"
                value={videoFolderName}
                onChange={onFolderNameChange}
                placeholder="Enter folder name"
                variant="outlined"
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="File Name"
                value={videoFileName}
                onChange={onFileNameChange}
                placeholder="Enter file name"
                variant="outlined"
                size="small"
              />
            </Grid>
          </Grid>
        </Box>

        {/* File Previews */}
        {videoSelectedFiles.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
              Selected Files
            </Typography>
            <Grid container spacing={2}>
              {videoSelectedFiles.map((file, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card sx={{ height: '100%' }}>
                    <CardMedia
                      component="video"
                      height="140"
                      src={URL.createObjectURL(file)}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ p: 1.5 }}>
                      <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                        {file.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Upload Response */}
        {videoUploadResponse && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
              Upload Response
            </Typography>
            <Box sx={{
              p: 2,
              bgcolor: videoUploadResponse.type === 'success' ? '#e8f5e9' : '#ffebee',
              borderRadius: 2,
            }}>
              <Typography variant="body2" color={videoUploadResponse.type === 'success' ? 'text.primary' : 'error'}>
                {videoUploadResponse.message}
              </Typography>
              {videoUploadResponse.data && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Bucket: {videoUploadResponse.data.bucket}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        )}

        {/* Signed URLs Display */}
        {videoSignedUrls?.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
              Generated Signed URLs
            </Typography>
            <Grid container spacing={2}>
              {videoSignedUrls.map((item, index) => (
                <Grid item xs={12} key={index}>
                  <Card sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {item.filename}
                      </Typography>
                      <Chip label={item.bucket} size="small" color="primary" variant="outlined" />
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ wordBreak: 'break-all' }}>
                      {item.gcs_path}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Footer */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button variant="outlined" onClick={onReset}>
            Close
          </Button>

          {/* Upload Button */}
          {(videoSignedUrls?.length > 0 || videoUploadResponse?.data?.signed_url) && (
            <Button
              variant="contained"
              color="primary"
              onClick={onUpload}
              sx={{ minWidth: 150 }}
            >
              {videoSignedUrls?.length > 0 ? 'Upload All Videos' : 'Upload Video'}
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default VideoUploadModal;
