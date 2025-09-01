import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  IconButton,
  Button,
  Modal,
} from "@mui/material";
// Removed individual eye/preview icon; preview now opens on image click
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ImageNotSupportedIcon from "@mui/icons-material/ImageNotSupported";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
  import JSZip from "jszip";
  import { saveAs } from "file-saver";

const CategorizedImageGallery = ({ categorizedImages }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedUrls, setSelectedUrls] = useState(new Set());
    const [isZipping, setIsZipping] = useState(false);
  const imagesPerPage = 8; // 4 per row x 2 rows

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setCurrentPage(0);
    setSelectedUrls(new Set());
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  // Removed eye/preview functionality per new UI

  const tabLabels = [
    { key: "highly_relevant", label: "Highly Relevant", count: categorizedImages?.highly_relevant?.length || 0 },
    { key: "low_relevant", label: "Low Relevant", count: categorizedImages?.low_relevant?.length || 0 },
];

  const getActiveImages = () => {
    const activeKey = tabLabels[activeTab]?.key;
    return categorizedImages?.[activeKey] || [];
  };

  const getPaginatedImages = () => {
    const images = getActiveImages();
    const startIndex = currentPage * imagesPerPage;
    const endIndex = startIndex + imagesPerPage;
    return images.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    const images = getActiveImages();
    return Math.ceil(images.length / imagesPerPage);
  };

  const selectedCount = useMemo(() => selectedUrls.size, [selectedUrls]);

  const toggleSelect = (imageUrl) => {
    setSelectedUrls((prev) => {
      const next = new Set(prev);
      if (next.has(imageUrl)) {
        next.delete(imageUrl);
      } else {
        next.add(imageUrl);
      }
      return next;
    });
  };

  const handleDownloadImage = async (imageUrl, idx) => {
    if (!imageUrl) return;

    try {
      // Fetch the image data
      const response = await fetch(imageUrl, { mode: 'cors' });
      
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }

      // Get the blob data
      const blob = await response.blob();
      
      // Create a direct download without creating a blob URL
      const link = document.createElement('a');
      link.style.display = 'none'; // Hide the link
      link.download = `image_${idx + 1}.jpg`;
      link.rel = "noopener";
      
      // Use the blob directly with createObjectURL but revoke immediately
      const url = window.URL.createObjectURL(blob);
      link.href = url;
      
      // Append to body, click, and remove immediately
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Revoke the URL immediately to prevent any tab opening
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error("Could not download the image:", error);
      // Fallback: try direct download without fetch
      const link = document.createElement("a");
      link.style.display = 'none';
      link.href = imageUrl;
      link.download = `image_${idx + 1}.jpg`;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  //   try {
  //     // Try to fetch and force a same-origin blob download when CORS allows
  //     const response = await fetch(imageUrl, { mode: "cors" });
  //     if (!response.ok) return fallback();
  //     const blob = await response.blob();
  //     const objectUrl = URL.createObjectURL(blob);
  //     const link = document.createElement("a");
  //     link.href = objectUrl;
  //     // Try to infer extension
  //     const contentType = response.headers.get("content-type") || "image/jpeg";
  //     const ext = contentType.includes("png") ? "png" : contentType.includes("webp") ? "webp" : contentType.includes("gif") ? "gif" : "jpg";
  //     link.download = `image_${idx + 1}.${ext}`;
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //     URL.revokeObjectURL(objectUrl);
  //   } catch (err) {
  //     // On CORS/Network errors, fall back to opening the URL with download attribute
  //     fallback();
  //   }
  // };

  const renderImageGrid = (images) => {
    if (!images || images.length === 0) {
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 8,
            px: 2,
            minHeight: "300px",
            backgroundColor: "#fafafa",
            borderRadius: "12px",
            border: "2px dashed #e0e0e0",
            mx: 2,
          }}
        >
          <ImageNotSupportedIcon
            sx={{
              fontSize: "4rem",
              color: "#bdbdbd",
              mb: 2,
            }}
          />
          <Typography
            variant="h6"
            sx={{
              color: "#757575",
              fontWeight: 500,
              mb: 1,
              textAlign: "center",
            }}
          >
            No Images Found
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#9e9e9e",
              textAlign: "center",
              maxWidth: "300px",
              lineHeight: 1.5,
            }}
          >
            No images were found in this category. Try adjusting your search query or explore other categories.
          </Typography>
        </Box>
      );
    }

    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 2,
          mt: 2,
        }}
      >
        {images.map((imgObj, imgIdx) => (
          imgObj.image_url ? (
            <Box
              key={`img-${activeTab}-${currentPage}-${imgIdx}`}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 1,
                border: "1px solid #eee",
                bgcolor: "#fafafa",
                p: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "180px",
                width: "100%",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <Box sx={{ position: "relative", width: "100%", height: "100%", p: 0 }} className="chat-image-container">
                {(() => {
                  const previewUrl = imgObj.image_url;
                  const downloadUrl = imgObj.download_url || imgObj.image_url;
                  return (
                    <>
                      <img
                        src={previewUrl}
                        alt={`result-${imgIdx}`}
                        className="chat-image"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedImage(previewUrl); // Open modal instead of new tab
                        }}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: 0,
                          margin: 0,
                          padding: 0,
                          transition: "filter 0.3s",
                          cursor: 'zoom-in'
                        }}
                      />

                {/* Selection circle (top-left) with white border; red when selected and white tick */}
                <Box
                  onClick={() => toggleSelect(downloadUrl)}
                  title={selectedUrls.has(downloadUrl) ? "Deselect" : "Select"}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    border: '2px solid #ffffff',
                    bgcolor: selectedUrls.has(downloadUrl) ? '#ee2326' : 'rgba(0,0,0,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 0 0 1px rgba(0,0,0,0.15)'
                  }}
                >
                  {selectedUrls.has(downloadUrl) && <CheckIcon sx={{ fontSize: 14, color: '#fff' }} />}
                </Box>

                {/* Action icon (top-right): download only */}
                <IconButton
                  size="small"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDownloadImage(downloadUrl, imgIdx); }}
                  sx={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    p: 0.5,
                    bgcolor: '#ffffff',
                    '&:hover': { bgcolor: 'rgba(255,255,255,1)' },
                  }}
                  aria-label="download"
                >
                  <Box component="img" src="/download.png" alt="download" />
                </IconButton>
                </>
                  );
                })()}
              </Box>
              <style>{`
                /* Removed blur effect on hover */
              `}</style>
            </Box>
          ) : null
        ))}
      </Box>
    );
  };

  const renderPagination = () => {
    const totalPages = getTotalPages();
    if (totalPages <= 1) return null;

    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: 1,
          mt: 3,
          mb: 2,
        }}
      >
        {/* Previous Button */}
        <Button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 0}
          sx={{
            minWidth: "auto",
            p: 1.5,
            color: currentPage === 0 ? "#ccc" : "#000",
            fontSize: "1.1rem",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.04)",
            },
          }}
        >
          <ChevronLeftIcon sx={{ fontSize: "1.5rem" }} />
        </Button>

        {/* Page Numbers */}
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {Array.from({ length: totalPages }, (_, index) => (
            <Button
              key={index}
              onClick={() => handlePageChange(index)}
              sx={{
                minWidth: "45px",
                height: "45px",
                borderRadius: "8px",
                backgroundColor: currentPage === index ? "#fe0d16" : "transparent",
                color: currentPage === index ? "black" : "#000",
                border: currentPage === index ? "none" : "1px solid #ddd",
                fontSize: "1.1rem",
                fontWeight: currentPage === index ? "bold" : "normal",
                "&:hover": {
                  backgroundColor: currentPage === index ? "#fe0d16" : "rgba(0,0,0,0.04)",
                },
              }}
            >
              {index + 1}
            </Button>
          ))}
        </Box>

        {/* Next Button */}
        <Button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
          sx={{
            minWidth: "auto",
            p: 1.5,
            color: currentPage === totalPages - 1 ? "#ccc" : "#000",
            fontSize: "1.1rem",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.04)",
            },
          }}
        >
          <ChevronRightIcon sx={{ fontSize: "1.5rem" }} />
        </Button>
      </Box>
    );
  };

  const handleDownloadSelected = () => {
    const urls = Array.from(selectedUrls);
    if (urls.length === 0) return;
    // Trigger each download via hidden iframes to avoid popup blockers and allow multiple downloads
    urls.forEach((url, index) => {
      setTimeout(() => {
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = url;
        document.body.appendChild(iframe);
        // Cleanup after some time
        setTimeout(() => {
          try { document.body.removeChild(iframe); } catch (e) { /* noop */ }
        }, 60000);
      }, index * 200);
    });
  };

  return (
    <Box sx={{ mt: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography >Image results for 3D shapes:</Typography>
        {selectedCount > 0 && (
          <Button
            variant="text"
            onClick={handleDownloadSelected}
            startIcon={
              <Box component="img" src="/download_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24 1.png" alt="download selected" sx={{ width: 25, height: 25 }} />
            }
            // sx={{ textTransform: 'none', color: '#111827' }}
          >
            Download Selected
          </Button>
        )}
      </Box>
      
      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            "& .MuiTab-root": {
              minWidth: "auto",
              px: 2,
              py: 1,
              fontSize: "0.875rem",
              fontWeight: 500,
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#ee2326",
            },
          }}
        >
          {tabLabels.map((tab, index) => (
            <Tab
              key={tab.key}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="body2">{tab.label}</Typography>
                  <Box
                    sx={{
                      backgroundColor: "#ee2326",
                      color: "white",
                      borderRadius: "50%",
                      width: 20,
                      height: 20,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                    }}
                  >
                    {tab.count}
                  </Box>
                </Box>
              }
            />
          ))}
        </Tabs>
      </Box>

      {/* Image Grid */}
      {renderImageGrid(getPaginatedImages())}

      {/* Removed bottom Download All button to match new UI */}

      {/* Pagination */}
      {renderPagination()}

      {/* Modal for enlarged image preview */}
      <Modal
        open={!!selectedImage}
        onClose={() => setSelectedImage(null)}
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
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={() => setSelectedImage(null)}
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
          {/* Enlarged Image */}
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Full size view"
              style={{
                width: 'auto',
                height: 'auto',
                maxWidth: '90vw',
                maxHeight: '90vh',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default CategorizedImageGallery;