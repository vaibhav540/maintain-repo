import React from 'react';
import {
  Box,
  TextField,
  IconButton,
  Button,
  Typography,
  Stack
} from '@mui/material';
import SendIcon from "@mui/icons-material/Send";
import ImageIcon from '@mui/icons-material/Image';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const ChatInput = ({
  input,
  selectedTool,
  loading,
  canImageQuery,
  canVideoQuery,
  canImageTraining,
  onInputChange,
  onToolChange,
  onSend,
  onKeyPress
}) => {
  return (
    <Box sx={{ mt: 4, mb: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, textAlign: 'center', mb: 3 }}>
        Welcome to Hero AI Platform
      </Typography>
      <Typography variant="h6" gutterBottom sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}>
        Enter keywords and select a tool below to get started
      </Typography>

      {/* Tool Selection */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Stack direction="row" spacing={2}>
          {canImageQuery && (
            <Button
              variant={selectedTool === "image" ? "contained" : "outlined"}
              startIcon={<ImageIcon />}
              onClick={() => onToolChange("image")}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
                borderColor: selectedTool === "image" ? 'transparent' : '#E3E3E3',
                backgroundColor: selectedTool === "image" ? '#B71C1C' : 'transparent',
                color: selectedTool === "image" ? 'white' : 'text.primary',
                '&:hover': {
                  backgroundColor: selectedTool === "image" ? '#8B0000' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              Image
            </Button>
          )}
          
          {canVideoQuery && (
            <Button
              variant={selectedTool === "video" ? "contained" : "outlined"}
              startIcon={<VideoFileIcon />}
              onClick={() => onToolChange("video")}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
                borderColor: selectedTool === "video" ? 'transparent' : '#E3E3E3',
                backgroundColor: selectedTool === "video" ? '#B71C1C' : 'transparent',
                color: selectedTool === "video" ? 'white' : 'text.primary',
                '&:hover': {
                  backgroundColor: selectedTool === "video" ? '#8B0000' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              Video
            </Button>
          )}
          
          {canImageTraining && (
            <Button
              variant={selectedTool === "image-training" ? "contained" : "outlined"}
              startIcon={<AutoAwesomeIcon />}
              onClick={() => onToolChange("image-training")}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
                borderColor: selectedTool === "image-training" ? 'transparent' : '#E3E3E3',
                backgroundColor: selectedTool === "image-training" ? '#B71C1C' : 'transparent',
                color: selectedTool === "image-training" ? 'white' : 'text.primary',
                '&:hover': {
                  backgroundColor: selectedTool === "image-training" ? '#8B0000' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              Image training
            </Button>
          )}
        </Stack>
      </Box>

      {/* Input Field */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, maxWidth: 800, mx: 'auto' }}>
        <TextField
          fullWidth
          multiline
          rows={3}
          value={input}
          onChange={onInputChange}
          onKeyPress={onKeyPress}
          placeholder="Enter your query here..."
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              backgroundColor: 'background.paper',
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#B71C1C',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#B71C1C',
              },
            },
          }}
        />
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <IconButton
            onClick={() => onToolChange("image")}
            sx={{
              width: 48,
              height: 48,
              backgroundColor: '#B71C1C',
              color: 'white',
              '&:hover': {
                backgroundColor: '#8B0000',
              },
            }}
          >
            <ImageIcon />
          </IconButton>
          
          <IconButton
            onClick={onSend}
            disabled={loading || !input.trim()}
            sx={{
              width: 48,
              height: 48,
              backgroundColor: '#B71C1C',
              color: 'white',
              '&:hover': {
                backgroundColor: '#8B0000',
              },
              '&:disabled': {
                backgroundColor: '#E0E0E0',
                color: '#9E9E9E',
              },
            }}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default ChatInput;
