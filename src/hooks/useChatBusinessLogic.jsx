import { useCallback } from 'react';
import chatService from '../services/chat.service';

export const useChatBusinessLogic = (
  modalStates,
  setNotification,
  showNotification
) => {
  const {
    // Image training states
    setImageTrainingSelectedFiles,
    setImageTrainingUploading,
    setImageTrainingUploadProgress,
    setImageTrainingUploadResponse,
    setImageTrainingShowAllPreviews,
    setTrainLoading,
    setTrainResponse,
    
    // Attachment states
    setSelectedFiles,
    setUploading,
    setUploadProgress,
    setUploadResponse,
    setAttachmentTrainLoading,
    setAttachmentTrainResponse,
    setAttachmentFinalProcessing,
    setAttachmentFinalResponse,
    setFinalBackgroundProcessing,
    setFinalProgress,
    setAttachmentShowAllPreviews,
    
    // Video states
    setVideoSelectedFiles,
    setVideoUploading,
    setVideoUploadResponse,
    setVideoSignedUrl,
    setVideoSignedUrls,
    setVideoBackgroundUploading,
    setVideoUploadProgress,
    setVideoProcessingLoading,
    setVideoProcessingResponse,
    setVideoProcessingBackground,
    setVideoProcessingProgress,
    setUploadedVideoData,
    
    // Reset function
    resetVideoModal
  } = modalStates;

  // Image training file selection
  const handleImageTrainingFileSelect = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/*';
    input.webkitdirectory = true;
    
    input.onchange = (e) => {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        setImageTrainingSelectedFiles(files);
        setImageTrainingShowAllPreviews(false);
      }
    };
    
    input.click();
  }, [setImageTrainingSelectedFiles, setImageTrainingShowAllPreviews]);

  // Image training upload
  const handleImageTrainingUpload = useCallback(async () => {
    if (modalStates.imageTrainingSelectedFiles.length === 0) return;
    
    setImageTrainingUploading(true);
    setImageTrainingUploadResponse(null);
    
    try {
      const formData = new FormData();
      
      modalStates.imageTrainingSelectedFiles.forEach((file) => {
        const filePath = file.webkitRelativePath || file.name;
        formData.append("files", file, filePath);
      });

      const result = await chatService.uploadImages(formData, (evt) => {
        if (!evt || !evt.total) return;
        const percent = Math.round((evt.loaded * 100) / evt.total);
        setImageTrainingUploadProgress(percent);
      });

      setImageTrainingUploadResponse({
        type: 'success',
        message: result?.message || 'Files uploaded successfully!',
        data: result
      });
    } catch (error) {
      console.error('Image training upload error:', error);
      setImageTrainingUploadResponse({
        type: 'error',
        message: error?.response?.data?.message || error?.message || 'Upload failed'
      });
    } finally {
      setImageTrainingUploading(false);
    }
  }, [modalStates.imageTrainingSelectedFiles, setImageTrainingUploading, setImageTrainingUploadResponse, setImageTrainingUploadProgress]);

  // Image training
  const handleImageTraining = useCallback(async () => {
    if (!modalStates.folderName.trim()) {
      showNotification('Please enter a folder name', 'warning');
      return;
    }
    
    setTrainLoading(true);
    setTrainResponse(null);
    
    try {
      const payload = {
        folder_name: modalStates.folderName,
        gcs_path: modalStates.imageTrainingUploadResponse?.data?.gcs_path
      };
      
      const result = await chatService.trainModel(payload);
      
      setTrainResponse({
        type: 'success',
        message: result?.message || 'Model training started successfully!',
        data: result
      });
      
      showNotification('Model training started successfully!', 'success');
    } catch (error) {
      console.error('Image training error:', error);
      setTrainResponse({
        type: 'error',
        message: error?.response?.data?.message || error?.message || 'Training failed'
      });
      showNotification('Training failed', 'error');
    } finally {
      setTrainLoading(false);
    }
  }, [modalStates.folderName, modalStates.imageTrainingUploadResponse, setTrainLoading, setTrainResponse, showNotification]);

  // Attachment file selection
  const handleAttachmentFileSelect = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/*';
    input.webkitdirectory = true;
    
    input.onchange = (e) => {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        setSelectedFiles(files);
        setAttachmentShowAllPreviews(false);
        modalStates.fileSelectionPendingRef.current = true;
      }
    };
    
    input.click();
  }, [setSelectedFiles, setAttachmentShowAllPreviews, modalStates.fileSelectionPendingRef]);

  // Attachment upload
  const handleAttachmentUpload = useCallback(async () => {
    if (modalStates.selectedFiles.length === 0) return;
   
    setUploading(true);
    setUploadResponse(null);
   
    try {
      const formData = new FormData();
     
      modalStates.selectedFiles.forEach((file) => {
        const filePath = file.webkitRelativePath || file.name;
        formData.append("files", file, filePath);
      });
 
      const result = await chatService.uploadImages(formData, (evt) => {
        if (!evt || !evt.total) return;
        const percent = Math.round((evt.loaded * 100) / evt.total);
        setUploadProgress(percent);
      });
 
      setUploadResponse({
        type: 'success',
        message: result?.message || 'Files uploaded successfully!',
        data: result
      });
    } catch (error) {
      console.error('Attachment upload error:', error);
      setUploadResponse({
        type: 'error',
        message: error?.response?.data?.message || error?.message || 'Upload failed'
      });
    } finally {
      setUploading(false);
    }
  }, [modalStates.selectedFiles, setUploading, setUploadResponse, setUploadProgress]);

  // Attachment training
  const handleAttachmentTrain = useCallback(async () => {
    if (!modalStates.uploadResponse?.data?.gcs_path) {
      showNotification('No GCS path found in upload response', 'warning');
      return;
    }
    
    setAttachmentTrainLoading(true);
    setAttachmentTrainResponse(null);
    
    try {
      const payload = {
        folder_name: 'attachment_training',
        gcs_path: modalStates.uploadResponse.data.gcs_path
      };
      
      const result = await chatService.trainModel(payload);
      
      setAttachmentTrainResponse({
        type: 'success',
        message: result?.message || 'Model training started successfully!',
        data: result
      });
      
      showNotification('Model training started successfully!', 'success');
    } catch (error) {
      console.error('Attachment training error:', error);
      setAttachmentTrainResponse({
        type: 'error',
        message: error?.response?.data?.message || error?.message || 'Training failed'
      });
      showNotification('Training failed', 'error');
    } finally {
      setAttachmentTrainLoading(false);
    }
  }, [modalStates.uploadResponse, setAttachmentTrainLoading, setAttachmentTrainResponse, showNotification]);

  // Attachment final process
  const handleAttachmentFinalProcess = useCallback(async () => {
    try {
      setAttachmentModalOpen(false);
      showNotification('Final process running on background, we will notify soon', 'info');
     
      setAttachmentFinalProcessing(true);
      setAttachmentFinalResponse(null);
      setFinalBackgroundProcessing(true);
      setFinalProgress(0);

      const folder_path = modalStates.uploadResponse?.data?.folder_path;

      if (!folder_path) {
        throw new Error('No folder path found in upload response');
      }

      const folderPathWithSlash = folder_path.endsWith('/') ? folder_path : `${folder_path}/`;
      
      setFinalProgress(10);

      const payload1 = {
        folder_paths: [folderPathWithSlash]
      };
     
      console.log('Calling create-payload-version-new with payload:', payload1);
      const result1 = await chatService.createPayloadVersionNew(payload1);
      setFinalProgress(50);
      console.log('API 1 response:', result1);

      const payload2 = {
        test_images_prefix: folderPathWithSlash
      };
     
      console.log('Calling face-tagging-embedding-insight with payload:', payload2);
      setFinalProgress(75);
      const result2 = await chatService.faceTaggingEmbeddingInsight(payload2);
      console.log('API 2 response:', result2);

      setFinalProgress(100);
      showNotification('Final process completed successfully!', 'success');
     
    } catch (error) {
      console.error('Final process error:', error);
      const special = getApiStatusMessage(error);
      if (special) {
        showNotification(special, 'warning');
      } else {
        showNotification('Something went wrong while final process please follow the process again', 'error');
      }
      setAttachmentFinalResponse({
        type: 'error',
        message: `Final process failed: ${error.message || 'Unknown error occurred'}`
      });
    } finally {
      setAttachmentFinalProcessing(false);
      setTimeout(() => {
        setFinalBackgroundProcessing(false);
        setFinalProgress(0);
      }, 800);
    }
  }, [modalStates.uploadResponse, setAttachmentModalOpen, setAttachmentFinalProcessing, setAttachmentFinalResponse, setFinalBackgroundProcessing, setFinalProgress, showNotification]);

  // Video file selection
  const handleVideoFileSelect = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'video/*';
    
    input.onchange = (e) => {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        setVideoSelectedFiles(files);
        if (files.length === 1) {
          setVideoFileName(files[0].name);
        }
      }
    };
    
    input.click();
  }, [setVideoSelectedFiles, setVideoFileName]);

  // Video upload
  const handleVideoUpload = useCallback(async () => {
    if (modalStates.videoSelectedFiles.length === 0) return;
    
    setVideoUploading(true);
    setVideoUploadResponse(null);
    
    try {
      const formData = new FormData();
      
      modalStates.videoSelectedFiles.forEach((file) => {
        formData.append("files", file);
      });
      
      formData.append("folder_name", modalStates.videoFolderName || "videos");
      formData.append("file_name", modalStates.videoFileName || modalStates.videoSelectedFiles[0].name);

      const result = await chatService.uploadVideos(formData);
      
      setVideoUploadResponse({
        type: 'success',
        message: result?.message || 'Video upload request successful!',
        data: result
      });
      
      if (result?.data?.signed_urls) {
        setVideoSignedUrls(result.data.signed_urls);
      } else if (result?.data?.signed_url) {
        setVideoSignedUrl(result.data.signed_url);
      }
    } catch (error) {
      console.error('Video upload error:', error);
      setVideoUploadResponse({
        type: 'error',
        message: error?.response?.data?.message || error?.message || 'Video upload failed'
      });
    } finally {
      setVideoUploading(false);
    }
  }, [modalStates.videoSelectedFiles, modalStates.videoFolderName, modalStates.videoFileName, setVideoUploading, setVideoUploadResponse, setVideoSignedUrls, setVideoSignedUrl]);

  // Video processing
  const handleVideoProcessing = useCallback(async () => {
    if (!modalStates.uploadedVideoData) {
      showNotification('No video data available for processing', 'error');
      return;
    }

    try {
      setVideoProcessingModalOpen(false);
      showNotification('Video processing started in background, we will notify you soon', 'info');
      
      setVideoProcessingLoading(true);
      setVideoProcessingResponse(null);
      setVideoProcessingBackground(true);
      setVideoProcessingProgress(0);
      
      setVideoProcessingProgress(10);

      const payload = {
        bucket_name: modalStates.uploadedVideoData.signed_urls?.[0]?.bucket || "hero-landing-bucket-videos",
        video_paths: modalStates.uploadedVideoData.signed_urls?.map(item => {
          const gcsPath = item.gcs_path;
          const pathMatch = gcsPath.match(/gs:\/\/[^\/]+\/(.+)/);
          return pathMatch ? pathMatch[1] : item.filename;
        }) || []
      };

      if (!payload.video_paths || payload.video_paths.length === 0) {
        throw new Error('No valid video paths found in upload response');
      }

      console.log('Processing videos with payload:', payload);
      console.log('Original upload response data:', modalStates.uploadedVideoData);

      setVideoProcessingProgress(25);
      
      const response = await chatService.processVideos(payload);
      
      setVideoProcessingProgress(75);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVideoProcessingProgress(100);
      showNotification('Videos processed successfully!', 'success');
      
      setVideoProcessingResponse({
        type: 'success',
        message: response?.message || 'Videos processed successfully!',
        data: response
      });
      
    } catch (err) {
      console.error('Video processing error:', err);
      showNotification('Failed to process videos', 'error');
      setVideoProcessingResponse({
        type: 'error',
        message: err?.response?.data?.message || err?.message || 'Failed to process videos'
      });
    } finally {
      setVideoProcessingLoading(false);
      setTimeout(() => {
        setVideoProcessingBackground(false);
        setVideoProcessingProgress(0);
      }, 800);
    }
  }, [modalStates.uploadedVideoData, setVideoProcessingModalOpen, setVideoProcessingLoading, setVideoProcessingResponse, setVideoProcessingBackground, setVideoProcessingProgress, showNotification]);

  // Helper function for API status messages
  const getApiStatusMessage = useCallback((error) => {
    const status = error?.response?.status;
    if (status === 504) return 'process still going on backend';
    if (status === 429) return 'already one process is in progress on backend please try after sometimes';
    return null;
  }, []);

  return {
    handleImageTrainingFileSelect,
    handleImageTrainingUpload,
    handleImageTraining,
    handleAttachmentFileSelect,
    handleAttachmentUpload,
    handleAttachmentTrain,
    handleAttachmentFinalProcess,
    handleVideoFileSelect,
    handleVideoUpload,
    handleVideoProcessing,
    getApiStatusMessage
  };
};
