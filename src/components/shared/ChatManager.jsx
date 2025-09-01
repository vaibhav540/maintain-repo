// ChatManager.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Modal,
} from "@mui/material";
import heroMotorLogo from "../../assets/logos/heroMotorLogo.png";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";
import CategorizedImageGallery from "./CategorizedImageGallery";

const ChatManager = ({ messages, onEditPrompt }) => {
  const messagesEndRef = useRef(null);
  // Pagination state: { [messageIndex]: pageNumber }
  const [imagePage, setImagePage] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  // Auto‑scroll to the newest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  // Helper to get current page for a message
  const getImagePage = (msgIdx) => imagePage[msgIdx] || 1;
  // Helper to set page for a message
  const setImagePageForMsg = (msgIdx, page) => setImagePage((prev) => ({ ...prev, [msgIdx]: page }));

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        flexGrow: 1,
        overflowY: "auto",
        padding: "10px 0",
        paddingBottom: "70px",
      }}
    >
{messages.map((message, index) => (
  <Box key={`message-wrapper-${index}`}>
    {/* ---------- USER PROMPT ---------- */}
    <motion.div
      key={`user-${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: "12px",
        marginTop:"20px",
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', maxWidth: '75%' }}>
        <Paper
          elevation={0}
          sx={{
            px: 3,
            py: 1.75,
            width: '100%',
            borderRadius: '18px',
            backgroundColor: '#FBE7DB',
            color: '#4B5563',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            fontSize: 16,
            lineHeight: 1.55,
          }}
        >
          <Typography variant="body1">{message.input_prompt}</Typography>
        </Paper>
        <IconButton
          size="small"
          aria-label="edit prompt"
          onClick={() => onEditPrompt && onEditPrompt(message.input_prompt)}
          sx={{ mt: 0.5, p: 0.3 }}
        >
          <Box component="img" src="/pencil-03.png" alt="edit" sx={{ width: 18, height: 18, opacity: 0.7 }} />
        </IconButton>
      </Box>
    </motion.div>

    {/* ---------- BOT REPLY ---------- */}
    <Box sx={{mb: 4, display: "flex", alignItems: "flex-start", gap: 1 }}>
      {/* Loader or static logo */}
      {message.text === undefined && (!Array.isArray(message.video_search_data) || message.video_search_data.length === 0) ? (
        <Box className="loader-container" sx={{ mt: 0.5 }}>
          <Box className="loader" />
          <img src={heroMotorLogo} alt="Logo" className="loader-logo" />
        </Box>
      ) : (
        <Box sx={{ mt: 1 }}>
          <img
            src={heroMotorLogo}
            alt="Logo"
            style={{ width: 28, borderRadius: "50%" }}
          />
        </Box>
      )}

      <motion.div
        key={`bot-${index}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        style={{
          display: "flex",
          flexDirection: "column",
          marginBottom: "10px",
          width: "100%",
        }}
      >
        <Paper
          elevation={2}
          sx={{
            px: 2,
            py: 1,
            maxWidth: "100%",
            borderRadius: "18px",
            backgroundColor: "background.ai_prompt",
            color: "text.primary",
            boxShadow: "none",
          }}
        >
          {/* Show message if present and no images */}
          {message.text && (!Array.isArray(message.images) || message.images.length === 0) && (
            <Box
              sx={{
                display: "inline-block",
                backgroundColor: "#F5D0BC", // slightly darker than user prompt #FBE7DB
                borderRadius: "18px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                px: 3,
                py: 1.75,
                // mt: 1,
                mb: 1,
                maxWidth: "80%",
                textAlign: "left",
              }}
            >
              <Typography variant="body1" sx={{ fontSize: 16, color: "#374151", letterSpacing: 0.1 }}>
                {message.text}
              </Typography>
            </Box>
          )}

          {/* Show categorized images if present and has images */}
          {message.categorized_images && 
           (message.categorized_images.highly_relevant?.length > 0 || 
            message.categorized_images.low_relevant?.length > 0) && (
            <CategorizedImageGallery categorizedImages={message.categorized_images} />
          )}

          {/* Show videos if present */}
          {Array.isArray(message.video_search_data) && message.video_search_data.length > 0 && (
            <VideoGallery videoData={message.video_search_data} />
          )}

          {/* When no videos are present, the plain text above already communicates the result */}
        </Paper>
      </motion.div>
    </Box>
  </Box>
))}



      <div ref={messagesEndRef} />

      {/* Image Modal */}
      <Modal
        open={!!selectedImage}
        onClose={handleCloseModal}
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
            maxWidth: '90vw',
            maxHeight: '90vh',
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            overflow: 'hidden',
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleCloseModal}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              color: 'white',
              zIndex: 1,
              '&:hover': {
                bgcolor: 'rgba(0, 0, 0, 0.7)',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
          
          {/* Image */}
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Full size view"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '90vh',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          )}
        </Box>
      </Modal>
    </motion.div>
  );
};

function VideoGallery({ videoData }) {
  const videoRefs = React.useRef([]);
  const [playingIndex, setPlayingIndex] = React.useState(null);
  const isSidebarOpen = useSelector(state => state.account.isSidebarOpen);

  // Limit to first 2 videos
  const limitedVideoData = videoData.slice(0, 1);

  const handlePlay = (idx, offsetSeconds = 0) => {
    // Pause all other videos
    videoRefs.current.forEach((video, i) => {
      if (video && i !== idx) {
        video.pause();
      }
    });
    // Seek to the requested frame_offset before/while playing
    const target = videoRefs.current[idx];
    if (target) {
      try {
        if (!Number.isNaN(offsetSeconds) && offsetSeconds > 0) {
          // If user tried to start earlier, always jump to offset
          if (!target.currentTime || target.currentTime < offsetSeconds - 0.25) {
            target.currentTime = offsetSeconds;
          }
        }
      } catch (e) {
        // no-op if seeking fails
      }
    }
    setPlayingIndex(idx);
  };

  return (
    <Box sx={{ mt: 1 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Video results for 3D shapes:
      </Typography>
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: isSidebarOpen ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            md: isSidebarOpen ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            lg: isSidebarOpen ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          },
          gap: { xs: 1, sm: 2, md: 2 },
          alignItems: "start",
        }}
      >
        {limitedVideoData.map((videoObj, vidIdx) => (
          <video
            key={`video-${vidIdx}`}
            width="100%"
            height="180"
            controls
            ref={el => (videoRefs.current[vidIdx] = el)}
            src={videoObj.gcs_signed_uri}
            style={{ borderRadius: 8, background: "#000", display: "block", margin: "0 auto", maxWidth: 400 }}
            preload="metadata"
            onLoadedMetadata={(e) => {
              const offset = Number(videoObj.frame_offset) || 0;
              if (offset > 0) {
                try { e.currentTarget.currentTime = offset; } catch (_) {}
              }
            }}
            onPlay={() => handlePlay(vidIdx, Number(videoObj.frame_offset) || 0)}
          >
            Your browser does not support the video tag.
          </video>
        ))}
      </Box>
    </Box>
  );
}

export default ChatManager;