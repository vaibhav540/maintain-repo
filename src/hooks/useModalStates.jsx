import { useState, useRef } from 'react';

export const useModalStates = () => {
  // Image training modal state
  const [imageTrainingModalOpen, setImageTrainingModalOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [imageTrainingLoading, setImageTrainingLoading] = useState(false);
  const [imageTrainingResponse, setImageTrainingResponse] = useState(null);
  const [createdGcsPath, setCreatedGcsPath] = useState("");
  const [showAllPreviews, setShowAllPreviews] = useState(false);
  const [trainLoading, setTrainLoading] = useState(false);
  const [trainResponse, setTrainResponse] = useState(null);
  const modalContentRef = useRef(null);
  
  // Dedicated image-training upload states (decoupled from attachment modal)
  const [imageTrainingSelectedFiles, setImageTrainingSelectedFiles] = useState([]);
  const [imageTrainingUploading, setImageTrainingUploading] = useState(false);
  const [imageTrainingUploadProgress, setImageTrainingUploadProgress] = useState(0);
  const [imageTrainingUploadResponse, setImageTrainingUploadResponse] = useState(null);
  const [imageTrainingShowAllPreviews, setImageTrainingShowAllPreviews] = useState(false);
  const attachmentContentRef = useRef(null);

  // Attachment state
  const [attachmentModalOpen, setAttachmentModalOpen] = useState(false);
  
  // Video upload state
  const [videoUploadModalOpen, setVideoUploadModalOpen] = useState(false);
  const [videoSelectedFiles, setVideoSelectedFiles] = useState([]);
  const [videoFolderName, setVideoFolderName] = useState("");
  const [videoFileName, setVideoFileName] = useState("");
  const [videoUploading, setVideoUploading] = useState(false);
  const [videoUploadResponse, setVideoUploadResponse] = useState(null);
  const [videoSignedUrl, setVideoSignedUrl] = useState(null);
  const [videoSignedUrls, setVideoSignedUrls] = useState([]);
  const videoFileInputRef = useRef(null);
  const [videoBackgroundUploading, setVideoBackgroundUploading] = useState(false);
  const [videoUploadProgress, setVideoUploadProgress] = useState(0);
  
  // Video processing state
  const [videoProcessingModalOpen, setVideoProcessingModalOpen] = useState(false);
  const [videoProcessingLoading, setVideoProcessingLoading] = useState(false);
  const [videoProcessingResponse, setVideoProcessingResponse] = useState(null);
  const [uploadedVideoData, setUploadedVideoData] = useState(null);
  const [videoProcessingProgress, setVideoProcessingProgress] = useState(0);
  const [videoProcessingBackground, setVideoProcessingBackground] = useState(false);

  // Attachment upload state
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResponse, setUploadResponse] = useState(null);
  const [attachmentTrainLoading, setAttachmentTrainLoading] = useState(false);
  const [attachmentTrainResponse, setAttachmentTrainResponse] = useState(null);
  const [attachmentFinalProcessing, setAttachmentFinalProcessing] = useState(false);
  const [attachmentFinalResponse, setAttachmentFinalResponse] = useState(null);
  const [finalBackgroundProcessing, setFinalBackgroundProcessing] = useState(false);
  const [finalProgress, setFinalProgress] = useState(0);
  const [attachmentShowAllPreviews, setAttachmentShowAllPreviews] = useState(false);
  const fileInputRef = useRef(null);
  
  // When user picks files, we mark this ref so modal-open effect won't clear those selections
  const fileSelectionPendingRef = useRef(false);

  // Reset all video modal related state to initial values
  const resetVideoModal = () => {
    try {
      if (videoFileInputRef.current) videoFileInputRef.current.value = '';
    } catch (e) {
      // ignore
    }
    setVideoUploadModalOpen(false);
    setVideoSelectedFiles([]);
    setVideoFolderName('');
    setVideoFileName('');
    // do not clear background upload state here so progress UI can continue
    setVideoUploadResponse(null);
    setVideoSignedUrl(null);
    setVideoSignedUrls([]);
    // Reset video processing state
    setVideoProcessingModalOpen(false);
    setVideoProcessingResponse(null);
    setUploadedVideoData(null);
    // Reset video processing progress state
    setVideoProcessingProgress(0);
    setVideoProcessingBackground(false);
  };

  return {
    // Image training states
    imageTrainingModalOpen,
    setImageTrainingModalOpen,
    folderName,
    setFolderName,
    imageTrainingLoading,
    setImageTrainingLoading,
    imageTrainingResponse,
    setImageTrainingResponse,
    createdGcsPath,
    setCreatedGcsPath,
    showAllPreviews,
    setShowAllPreviews,
    trainLoading,
    setTrainLoading,
    trainResponse,
    setTrainResponse,
    modalContentRef,
    imageTrainingSelectedFiles,
    setImageTrainingSelectedFiles,
    imageTrainingUploading,
    setImageTrainingUploading,
    imageTrainingUploadProgress,
    setImageTrainingUploadProgress,
    imageTrainingUploadResponse,
    setImageTrainingUploadResponse,
    imageTrainingShowAllPreviews,
    setImageTrainingShowAllPreviews,
    
    // Attachment states
    attachmentContentRef,
    attachmentModalOpen,
    setAttachmentModalOpen,
    selectedFiles,
    setSelectedFiles,
    uploading,
    setUploading,
    uploadProgress,
    setUploadProgress,
    uploadResponse,
    setUploadResponse,
    attachmentTrainLoading,
    setAttachmentTrainLoading,
    attachmentTrainResponse,
    setAttachmentTrainResponse,
    attachmentFinalProcessing,
    setAttachmentFinalProcessing,
    attachmentFinalResponse,
    setAttachmentFinalResponse,
    finalBackgroundProcessing,
    setFinalBackgroundProcessing,
    finalProgress,
    setFinalProgress,
    attachmentShowAllPreviews,
    setAttachmentShowAllPreviews,
    fileInputRef,
    fileSelectionPendingRef,
    
    // Video states
    videoUploadModalOpen,
    setVideoUploadModalOpen,
    videoSelectedFiles,
    setVideoSelectedFiles,
    videoFolderName,
    setVideoFolderName,
    videoFileName,
    setVideoFileName,
    videoUploading,
    setVideoUploading,
    videoUploadResponse,
    setVideoUploadResponse,
    videoSignedUrl,
    setVideoSignedUrl,
    videoSignedUrls,
    setVideoSignedUrls,
    videoFileInputRef,
    videoBackgroundUploading,
    setVideoBackgroundUploading,
    videoUploadProgress,
    setVideoUploadProgress,
    videoProcessingModalOpen,
    setVideoProcessingModalOpen,
    videoProcessingLoading,
    setVideoProcessingLoading,
    videoProcessingResponse,
    setVideoProcessingResponse,
    uploadedVideoData,
    setUploadedVideoData,
    videoProcessingProgress,
    setVideoProcessingProgress,
    videoProcessingBackground,
    setVideoProcessingBackground,
    
    // Reset function
    resetVideoModal
  };
};
