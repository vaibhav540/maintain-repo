import React from 'react';
import {
  Modal,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  LinearProgress,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import FolderIcon from '@mui/icons-material/Folder';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const AttachmentModal = ({
  open,
  selectedFiles,
  uploading,
  uploadProgress,
  uploadResponse,
  attachmentTrainLoading,
  attachmentTrainResponse,
  attachmentFinalProcessing,
  attachmentFinalResponse,
  attachmentShowAllPreviews,
  onFileSelect,
  onUpload,
  onTrain,
  onFinalProcess,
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
            Upload & Train Images
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* File Selection */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
            Select Image Files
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
              {selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : 'No files selected'}
            </Typography>
          </Box>
        </Box>

        {/* File Previews */}
        {selectedFiles.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#0F0F10' }}>
              Selected Files
            </Typography>
            <Grid container spacing={2}>
              {(attachmentShowAllPreviews ? selectedFiles : selectedFiles.slice(0, 4)).map((file, index) => (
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
            {selectedFiles.length > 4 && !attachmentShowAllPreviews && (
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Button variant="text" onClick={onShowMore}>More...</Button>
              </Box>
            )}
          </Box>
        )}

        {/* Upload Progress */}
        {uploading && (
          <Box sx={{ mb: 3 }}>
            <LinearProgress variant="determinate" value={uploadProgress} />
            <Typography variant="caption" color="text.secondary">
              Uploading... {uploadProgress}%
            </Typography>
          </Box>
        )}

        {/* Upload Response + Train CTA */}
        {uploadResponse && (
          <Box sx={{
            mt: 2,
            p: 2,
            bgcolor: uploadResponse.type === 'success' ? '#e8f5e9' : '#ffebee',
            borderRadius: 2,
            mb: 3
          }}>
            <Typography variant="body2" color={uploadResponse.type === 'success' ? 'text.primary' : 'error'}>
              {uploadResponse.message}
            </Typography>
            
            {/* Train Model Button - Show only on successful upload */}
            {uploadResponse.type === 'success' && !attachmentTrainResponse && (
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={onTrain}
                  disabled={attachmentTrainLoading}
                  startIcon={<FolderIcon />}
                  sx={{ minWidth: 150 }}
                >
                  {attachmentTrainLoading ? 'Training...' : 'Train Model'}
                </Button>
              </Box>
            )}
          </Box>
        )}

        {/* Training Response */}
        {attachmentTrainResponse && (
          <Box sx={{
            mt: 2,
            p: 2,
            bgcolor: attachmentTrainResponse.type === 'success' ? '#e8f5e9' : '#ffebee',
            borderRadius: 2,
            mb: 3
          }}>
            <Typography variant="body2" color={attachmentTrainResponse.type === 'success' ? 'text.primary' : 'error'}>
              {attachmentTrainResponse.message}
            </Typography>
            {attachmentTrainResponse.data && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  GCS Path: {attachmentTrainResponse.data.gcs_path}
                </Typography>
              </Box>
            )}
          </Box>
        )}

        {/* Modal Footer */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          {uploadResponse?.type === 'success' && !attachmentFinalResponse ? (
            <Chip
              label={attachmentFinalProcessing ? 'Processing...' : 'Final Process'}
              clickable
              onClick={onFinalProcess}
              disabled={attachmentFinalProcessing}
              sx={{
                height: 32,
                borderRadius: 16,
                fontSize: 12,
                px: 2,
                backgroundColor: 'rgba(204,0,0,0.08)',
                color: '#B71C1C',
                border: '1px solid #B71C1C',
                '&:hover': { backgroundColor: 'rgba(204,0,0,0.12)' },
                '&:disabled': { opacity: 0.5 },
              }}
            />
          ) : attachmentFinalResponse?.type === 'error' ? (
            <Chip
              label="Close"
              clickable
              onClick={onClose}
              sx={{
                height: 32,
                borderRadius: 16,
                fontSize: 12,
                px: 2,
                backgroundColor: 'transparent',
                color: 'text.secondary',
                border: '1px solid #E3E3E3',
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.04)',
                },
              }}
            />
          ) : !uploadResponse ? (
            <Button variant="outlined" onClick={onClose}>
              Close
            </Button>
          ) : (
            <Button variant="outlined" onClick={onClose}>
              Close
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default AttachmentModal;
