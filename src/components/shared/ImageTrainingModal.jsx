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
  LinearProgress,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import FolderIcon from '@mui/icons-material/Folder';

const ImageTrainingModal = ({
  open,
  folderName,
  imageTrainingSelectedFiles,
  imageTrainingUploading,
  imageTrainingUploadProgress,
  imageTrainingUploadResponse,
  showAllPreviews,
  trainLoading,
  trainResponse,
  createdGcsPath,
  onFolderNameChange,
  onFileSelect,
  onUpload,
  onTrain,
  onClose,
  onShowMore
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
          maxWidth: '900px',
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
            Image Training
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Folder Name Input */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
            Training Folder Name
          </Typography>
          <TextField
            fullWidth
            label="Folder Name"
            value={folderName}
            onChange={onFolderNameChange}
            placeholder="Enter folder name for training"
            variant="outlined"
            size="small"
            sx={{ maxWidth: 400 }}
          />
        </Box>

        {/* File Selection */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
            Select Training Images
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
              {imageTrainingSelectedFiles.length > 0 ? `${imageTrainingSelectedFiles.length} file(s) selected` : 'No files selected'}
            </Typography>
          </Box>
        </Box>

        {/* File Previews */}
        {imageTrainingSelectedFiles.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
              Selected Training Images
            </Typography>
            <Grid container spacing={2}>
              {(showAllPreviews ? imageTrainingSelectedFiles : imageTrainingSelectedFiles.slice(0, 4)).map((file, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card sx={{ height: '100%' }}>
                    <CardMedia
                      component="img"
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
            {imageTrainingSelectedFiles.length > 4 && !showAllPreviews && (
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Button variant="text" onClick={onShowMore}>More...</Button>
              </Box>
            )}
          </Box>
        )}

        {/* Upload Progress */}
        {imageTrainingUploading && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress variant="determinate" value={imageTrainingUploadProgress} />
            <Typography variant="caption" color="text.secondary">
              Uploading... {imageTrainingUploadProgress}%
            </Typography>
          </Box>
        )}

        {/* Upload Response */}
        {imageTrainingUploadResponse && (
          <Box sx={{
            mt: 2,
            p: 2,
            bgcolor: imageTrainingUploadResponse.type === 'success' ? '#e8f5e9' : '#ffebee',
            borderRadius: 2,
          }}>
            <Typography variant="body2" color={imageTrainingUploadResponse.type === 'success' ? 'text.primary' : 'error'}>
              {imageTrainingUploadResponse.message}
            </Typography>
            {imageTrainingUploadResponse.type === 'success' && !trainResponse ? (
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={onTrain}
                  disabled={trainLoading}
                  startIcon={<FolderIcon />}
                  sx={{ minWidth: 150 }}
                >
                  {trainLoading ? 'Training...' : 'Start Training'}
                </Button>
              </Box>
            ) : null}
          </Box>
        )}

        {/* Training Response */}
        {trainResponse && (
          <Box sx={{
            mt: 2,
            p: 2,
            bgcolor: trainResponse.type === 'success' ? '#e8f5e9' : '#ffebee',
            borderRadius: 2,
          }}>
            <Typography variant="body2" color={trainResponse.type === 'success' ? 'text.primary' : 'error'}>
              {trainResponse.message}
            </Typography>
            {trainResponse.data && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  GCS Path: {trainResponse.data.gcs_path}
                </Typography>
              </Box>
            )}
          </Box>
        )}

        {/* Modal Footer */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button variant="outlined" onClick={onClose}>
            Close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default ImageTrainingModal;
