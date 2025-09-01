import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Stack,
  Chip,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import chatService from "../services/chat.service";
import useChat from "../hooks/useChat";
import { setIsFirstLoading, setSessionID, setSegment, setActiveTool } from "../redux/actions";
import ChatManager from "./shared/ChatManager";
import { hasPermission } from "../utils/roleUtils";

// Import new components
import ProgressBars from "./shared/ProgressBars";
import Notification from "./shared/Notification";
import VideoProcessingModal from "./shared/VideoProcessingModal";
import VideoUploadModal from "./shared/VideoUploadModal";
import AttachmentModal from "./shared/AttachmentModal";
import ImageTrainingModal from "./shared/ImageTrainingModal";
import ChatInput from "./shared/ChatInput";

// Import new hooks
import { useModalStates } from "../hooks/useModalStates";
import { useChatBusinessLogic } from "../hooks/useChatBusinessLogic";

const ChatInterface = () => {
  // Unified query page: active tab controls the segment
  // Read role from Redux first
  const userRole = useSelector((state) => state.account.userRole);

  // derive permissions for current role (computed after userRole available)
  const canImageQuery = hasPermission(userRole, "imageQuery");
  const canVideoQuery = hasPermission(userRole, "videoQuery");
  const canImageTraining = hasPermission(userRole, "imageTraining");
  const canFileUpload = hasPermission(userRole, "fileUpload");

  // categorize roles for UI flow
  const isAdminLike = userRole === 'super_admin' || userRole === 'admin';
  const isExternal = userRole === 'external';

  // pick sensible initial tool based on permissions (image -> video -> image-training -> fallback)
  const initialTool = canImageQuery ? "image" : canVideoQuery ? "video" : canImageTraining ? "image-training" : "image";
  const [selectedTool, setSelectedTool] = useState(initialTool); // image | video | image-training
  const segment = selectedTool === "video" ? "videoQuery" : "imageQuery";
  
  // ensure selectedTool remains allowed when role changes
  useEffect(() => {
    if (selectedTool === "image" && !canImageQuery) {
      if (canVideoQuery) setSelectedTool("video");
      else if (canImageTraining) setSelectedTool("image-training");
    }
    if (selectedTool === "video" && !canVideoQuery) {
      if (canImageQuery) setSelectedTool("image");
      else if (canImageTraining) setSelectedTool("image-training");
    }
    if (selectedTool === "image-training" && !canImageTraining) {
      if (canImageQuery) setSelectedTool("image");
      else if (canVideoQuery) setSelectedTool("video");
    }
  }, [userRole, canImageQuery, canVideoQuery, canImageTraining]);

  const isSidebarOpen = useSelector((state) => state.account.isSidebarOpen);
  const accountDetails = useSelector((state) => state.account.accountDetails);
  const sessionID = useSelector((state) => state.chat[segment].session_id);
  const messages = useSelector((state) => state.chat[segment].chat);
  const isFirstLoad = useSelector((state) => state.account.isFirstLoading);
  const dispatch = useDispatch();
  
  const {
    addMessage,
    addMessageToChat,
    allChatData,
    currentChat,
    currentSessionId,
    startNewChat,
  } = useChat(segment);
  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Use custom hooks for modal states and business logic
  const modalStates = useModalStates();
  
  // Notification state
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    severity: 'info', // 'success', 'error', 'warning', 'info'
    duration: 6000
  });

  // Reset chat and first-load when switching tabs
  useEffect(() => {
    // When the active tab changes, start a new empty chat session for that segment
    if (selectedTool !== "image-training") {
      startNewChat();
      dispatch(setSegment(segment));
      dispatch(setActiveTool(selectedTool));
    } else {
      // For image-training tab, also start a new chat session
      startNewChat();
      dispatch(setSegment("imageQuery")); // Set to imageQuery segment for image-training
      dispatch(setActiveTool("image-training"));
    }
  }, [selectedTool]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // When the attachment modal opens, clear any stale upload/processing state
  // except when we just set selected files from the file picker/drop (fileSelectionPendingRef)
  useEffect(() => {
    if (!modalStates.attachmentModalOpen) return;
    if (modalStates.fileSelectionPendingRef.current) {
      // clear the flag and keep the selected files as they were just set
      modalStates.fileSelectionPendingRef.current = false;
      return;
    }

    // Otherwise, ensure the modal starts fresh
    modalStates.setSelectedFiles([]);
    modalStates.setUploadResponse(null);
    modalStates.setAttachmentTrainResponse(null);
    modalStates.setAttachmentFinalResponse(null);
    modalStates.setAttachmentShowAllPreviews(false);
  }, [modalStates.attachmentModalOpen]);

  // Show notification function
  const showNotification = (message, severity = 'info', duration = 6000) => {
    setNotification({
      open: true,
      message,
      severity,
      duration
    });
  };

  // Close notification function
  const closeNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
  };

  // Use custom hook for business logic
  const businessLogic = useChatBusinessLogic(modalStates, setNotification, showNotification);

  // Handle input change
  const handleInputChange = (event) => {
    setInput(event.target.value);
  };

  // Handle tool change
  const handleToolChange = (tool) => {
    setSelectedTool(tool);
  };

  // Handle key press
  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  // Handle send message
  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      input_prompt: input,
      text: input,
      images: [],
      meta_skip_recent: false,
    };

    addMessage([...messages, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await chatService.sendMessage(input, selectedTool);
      
      const aiMessage = {
        input_prompt: input,
        text: response.data.text || response.data.message || "No response received",
        images: response.data.images || [],
        meta_skip_recent: false,
      };

      addMessage([...messages, userMessage, aiMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        input_prompt: input,
        text: "Sorry, I encountered an error. Please try again.",
        images: [],
        meta_skip_recent: false,
      };
      addMessage([...messages, userMessage, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // Handle image training modal close
  const handleImageTrainingModalClose = () => {
    modalStates.setImageTrainingModalOpen(false);
    modalStates.setFolderName("");
    modalStates.setImageTrainingSelectedFiles([]);
    modalStates.setImageTrainingUploadResponse(null);
    modalStates.setTrainResponse(null);
    modalStates.setImageTrainingShowAllPreviews(false);
  };

  // Handle attachment modal close
  const handleAttachmentModalClose = () => {
    modalStates.setAttachmentModalOpen(false);
    modalStates.setSelectedFiles([]);
    modalStates.setUploadResponse(null);
    modalStates.setAttachmentTrainResponse(null);
    modalStates.setAttachmentFinalResponse(null);
    modalStates.setAttachmentShowAllPreviews(false);
  };

  // Handle video upload modal close
  const handleVideoUploadModalClose = () => {
    modalStates.setVideoUploadModalOpen(false);
    modalStates.setVideoSelectedFiles([]);
    modalStates.setVideoFolderName("");
    modalStates.setVideoFileName("");
    modalStates.setVideoUploadResponse(null);
    modalStates.setVideoSignedUrl(null);
    modalStates.setVideoSignedUrls([]);
  };

  // Handle video processing modal close
  const handleVideoProcessingModalClose = () => {
    modalStates.setVideoProcessingModalOpen(false);
    modalStates.setVideoProcessingResponse(null);
    modalStates.setUploadedVideoData(null);
  };

  // Handle video upload button click
  const handleVideoUploadButtonClick = () => {
    if (!modalStates.uploadedVideoData) {
      showNotification('No video data available for processing', 'error');
      return;
    }

    // If we have multiple signed URLs, upload all. Otherwise upload the single file.
    const signedArray = Array.isArray(modalStates.videoSignedUrls) && modalStates.videoSignedUrls.length > 0 ? modalStates.videoSignedUrls : null;
    if (signedArray) {
      // Reset modal early so user can continue
      modalStates.resetVideoModal();
      showNotification('Uploading multiple videos in background...', 'info');
      (async () => {
        try {
          modalStates.setVideoBackgroundUploading(true);
          // Cumulative progress across all files
          const totalBytes = modalStates.videoSelectedFiles.reduce((acc, f) => acc + (f.size || 0), 0) || 0;
          let uploadedBytes = 0;
          modalStates.setVideoUploadProgress(0);

          for (const file of modalStates.videoSelectedFiles) {
            const entry = signedArray.find(x => x.filename === file.name);
            if (!entry?.signed_url) {
              console.warn('Missing signed URL for file', file.name);
              continue;
            }
            await new Promise((resolve, reject) => {
              const xhr = new XMLHttpRequest();
              xhr.open('PUT', entry.signed_url, true);
              xhr.upload.onprogress = (e) => {
                if (e.lengthComputable && totalBytes > 0) {
                  const currentTotal = uploadedBytes + e.loaded;
                  const pct = Math.max(0, Math.min(100, Math.round((currentTotal * 100) / totalBytes)));
                  modalStates.setVideoUploadProgress(pct);
                }
              };
              xhr.onload = () => {
                if (xhr.status >= 200 && xhr.status < 300) resolve();
                else reject(new Error(`Upload failed: ${xhr.status} ${xhr.statusText}`));
              };
              xhr.onerror = () => reject(new Error('Network error during upload'));
              xhr.send(file);
            });
            // On successful upload of this file, advance the base uploadedBytes
            uploadedBytes += file.size || 0;
            if (totalBytes > 0) {
              const pct = Math.max(0, Math.min(100, Math.round((uploadedBytes * 100) / totalBytes)));
              modalStates.setVideoUploadProgress(pct);
            }
          }
          modalStates.setVideoUploadProgress(100);
          showNotification('All videos uploaded successfully', 'success');
          
          // Store the upload response data for processing
          modalStates.setUploadedVideoData(modalStates.videoUploadResponse?.data);
          // Show processing popup
          modalStates.setVideoProcessingModalOpen(true);
        } catch (err) {
          console.error('Multi video upload failed', err);
          showNotification('Some uploads failed. Check console for details.', 'error');
        } finally {
          modalStates.setVideoBackgroundUploading(false);
          // Give the user a moment to see 100%
          setTimeout(() => modalStates.setVideoUploadProgress(0), 800);
        }
      })();
      return;
    }

    // Single upload fallback
    const signed = modalStates.videoUploadResponse?.data?.signed_url || modalStates.videoSignedUrl;
    const file = modalStates.videoSelectedFiles.find(f => f.name === modalStates.videoFileName) || modalStates.videoSelectedFiles[0];
    if (!signed) return showNotification('Missing signed URL', 'warning');
    if (!file) return showNotification('Video file not available for upload', 'warning');

    modalStates.resetVideoModal();
    showNotification('Video uploading is in progress in the background. We will notify you soon.', 'info');

    (async () => {
      try {
        modalStates.setVideoBackgroundUploading(true);
        modalStates.setVideoUploadProgress(0);

        await (function uploadFileXHR(url, file, onProgress) {
          return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('PUT', url, true);

            xhr.upload.onprogress = (e) => {
              if (e.lengthComputable) {
                const pct = Math.round((e.loaded * 100) / e.total);
                onProgress(pct);
              }
            };

            xhr.onload = () => {
              if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response);
              else reject(new Error(`Upload failed: ${xhr.status} ${xhr.statusText}`));
            };
            xhr.onerror = () => reject(new Error('Network error during upload'));
            xhr.send(file);
          });
        })(signed, file, (pct) => modalStates.setVideoUploadProgress(pct));

        modalStates.setVideoUploadProgress(100);
        showNotification('Video uploaded successfully', 'success');
        
        // Store the upload response data for processing
        modalStates.setUploadedVideoData(modalStates.videoUploadResponse?.data);
        // Show processing popup
        modalStates.setVideoProcessingModalOpen(true);
      } catch (err) {
        console.error('Background video upload failed', err);
        showNotification('Video upload failed', 'error');
      } finally {
        modalStates.setVideoBackgroundUploading(false);
        setTimeout(() => modalStates.setVideoUploadProgress(0), 800);
      }
    })();
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Main Chat Interface */}
      <Box sx={{ display: 'flex', height: '100vh', gap: 2 }}>
        {/* Main Content Area */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Chat Messages */}
          <Box sx={{ flex: 1, overflow: 'auto', mb: 2 }}>
            {isFirstLoad ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <CircularProgress />
              </Box>
            ) : (
              <ChatManager
                messages={messages}
                loading={loading}
                selectedTool={selectedTool}
                onImageTrainingClick={() => modalStates.setImageTrainingModalOpen(true)}
                onAttachmentClick={() => modalStates.setAttachmentModalOpen(true)}
                onVideoUploadClick={() => modalStates.setVideoUploadModalOpen(true)}
              />
            )}
            <div ref={messagesEndRef} />
          </Box>

          {/* Chat Input */}
          <ChatInput
            input={input}
            selectedTool={selectedTool}
            loading={loading}
            canImageQuery={canImageQuery}
            canVideoQuery={canVideoQuery}
            canImageTraining={canImageTraining}
            onInputChange={handleInputChange}
            onToolChange={handleToolChange}
            onSend={handleSend}
            onKeyPress={handleKeyPress}
          />
        </Box>
      </Box>

      {/* Modals */}
      <ImageTrainingModal
        open={modalStates.imageTrainingModalOpen}
        folderName={modalStates.folderName}
        imageTrainingSelectedFiles={modalStates.imageTrainingSelectedFiles}
        imageTrainingUploading={modalStates.imageTrainingUploading}
        imageTrainingUploadProgress={modalStates.imageTrainingUploadProgress}
        imageTrainingUploadResponse={modalStates.imageTrainingUploadResponse}
        showAllPreviews={modalStates.imageTrainingShowAllPreviews}
        trainLoading={modalStates.trainLoading}
        trainResponse={modalStates.trainResponse}
        createdGcsPath={modalStates.createdGcsPath}
        onFolderNameChange={(e) => modalStates.setFolderName(e.target.value)}
        onFileSelect={businessLogic.handleImageTrainingFileSelect}
        onUpload={businessLogic.handleImageTrainingUpload}
        onTrain={businessLogic.handleImageTraining}
        onClose={handleImageTrainingModalClose}
        onShowMore={() => modalStates.setImageTrainingShowAllPreviews(true)}
      />

      <AttachmentModal
        open={modalStates.attachmentModalOpen}
        selectedFiles={modalStates.selectedFiles}
        uploading={modalStates.uploading}
        uploadProgress={modalStates.uploadProgress}
        uploadResponse={modalStates.uploadResponse}
        attachmentTrainLoading={modalStates.attachmentTrainLoading}
        attachmentTrainResponse={modalStates.attachmentTrainResponse}
        attachmentFinalProcessing={modalStates.attachmentFinalProcessing}
        attachmentFinalResponse={modalStates.attachmentFinalResponse}
        attachmentShowAllPreviews={modalStates.attachmentShowAllPreviews}
        onFileSelect={businessLogic.handleAttachmentFileSelect}
        onUpload={businessLogic.handleAttachmentUpload}
        onTrain={businessLogic.handleAttachmentTrain}
        onFinalProcess={businessLogic.handleAttachmentFinalProcess}
        onClose={handleAttachmentModalClose}
        onShowMore={() => modalStates.setAttachmentShowAllPreviews(true)}
      />

      <VideoUploadModal
        open={modalStates.videoUploadModalOpen}
        videoSelectedFiles={modalStates.videoSelectedFiles}
        videoFolderName={modalStates.videoFolderName}
        videoFileName={modalStates.videoFileName}
        videoUploading={modalStates.videoUploading}
        videoUploadResponse={modalStates.videoUploadResponse}
        videoSignedUrls={modalStates.videoSignedUrls}
        onFolderNameChange={(e) => modalStates.setVideoFolderName(e.target.value)}
        onFileNameChange={(e) => modalStates.setVideoFileName(e.target.value)}
        onFileSelect={businessLogic.handleVideoFileSelect}
        onUpload={businessLogic.handleVideoUpload}
        onClose={handleVideoUploadModalClose}
        onReset={modalStates.resetVideoModal}
      />

      <VideoProcessingModal
        open={modalStates.videoProcessingModalOpen}
        videoProcessingResponse={modalStates.videoProcessingResponse}
        videoProcessingLoading={modalStates.videoProcessingLoading}
        uploadedVideoData={modalStates.uploadedVideoData}
        onProcessVideos={businessLogic.handleVideoProcessing}
        onClose={handleVideoProcessingModalClose}
      />

      {/* Progress Bars */}
      <ProgressBars
        videoBackgroundUploading={modalStates.videoBackgroundUploading}
        videoUploadProgress={modalStates.videoUploadProgress}
        videoProcessingBackground={modalStates.videoProcessingBackground}
        videoProcessingProgress={modalStates.videoProcessingProgress}
        finalBackgroundProcessing={modalStates.finalBackgroundProcessing}
        finalProgress={modalStates.finalProgress}
      />

      {/* Notification */}
      <Notification
        notification={notification}
        onClose={closeNotification}
      />
    </Container>
  );
};

export default ChatInterface;