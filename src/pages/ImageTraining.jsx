import React, { useRef } from "react";
import "../styles/ImageTraining.css";

export default function ImageTraining() {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const files = event.target.files;
    console.log("Selected files:", files);
  };

  return (
    <div className="image-training-container">
      <button className="hero-button" onClick={handleButtonClick}>
        Image Training
      </button>
      <button className="hero-button" onClick={handleButtonClick}>
        Image Uploading
      </button>
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
}
