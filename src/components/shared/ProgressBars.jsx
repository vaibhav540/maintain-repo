import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

const ProgressBars = ({
  videoBackgroundUploading,
  videoUploadProgress,
  videoProcessingBackground,
  videoProcessingProgress,
  finalBackgroundProcessing,
  finalProgress
}) => {
  return (
    <Box sx={{ position: 'fixed', top: 16, right: 24, zIndex: 1400, display: 'flex', flexDirection: 'column', gap: 1 }}>
      {/* Video upload progress */}
      {(videoBackgroundUploading || videoUploadProgress > 0) && (
        <Box sx={{ bgcolor: 'background.paper', p: 1, borderRadius: 2, boxShadow: 4, display: 'flex', alignItems: 'center', gap: 1, minWidth: 280 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#fff8e1', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ffd54f' }}>
            <Box component="img" src="/uploadvideo.png" alt="video" sx={{ width: 20, height: 20 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>Video upload</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress variant="determinate" value={videoUploadProgress} sx={{ height: 8, borderRadius: 1 }} />
              </Box>
              <Typography variant="caption" sx={{ minWidth: 36, textAlign: 'right' }}>{videoUploadProgress}%</Typography>
            </Box>
          </Box>
        </Box>
      )}
      
      {/* Video processing progress */}
      {(videoProcessingBackground || videoProcessingProgress > 0) && (
        <Box sx={{ bgcolor: 'background.paper', p: 1, borderRadius: 2, boxShadow: 4, display: 'flex', alignItems: 'center', gap: 1, minWidth: 280 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2196f3' }}>
            <Box component="img" src="/uploadvideo.png" alt="video processing" sx={{ width: 20, height: 20 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>Video processing</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress variant="determinate" value={videoProcessingProgress} sx={{ height: 8, borderRadius: 1 }} />
              </Box>
              <Typography variant="caption" sx={{ minWidth: 36, textAlign: 'right' }}>{videoProcessingProgress}%</Typography>
            </Box>
          </Box>
        </Box>
      )}
      
      {/* Final process progress */}
      {(finalBackgroundProcessing || finalProgress > 0) && (
        <Box sx={{ bgcolor: 'background.paper', p: 1, borderRadius: 2, boxShadow: 4, display: 'flex', alignItems: 'center', gap: 1, minWidth: 280 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: '#fff8e1', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ffd54f' }}>
            <Box component="img" src="/attatchment-01.png" alt="final" sx={{ width: 20, height: 20 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>Final process</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress variant="determinate" value={finalProgress} sx={{ height: 8, borderRadius: 1 }} />
              </Box>
              <Typography variant="caption" sx={{ minWidth: 36, textAlign: 'right' }}>{finalProgress}%</Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ProgressBars;
