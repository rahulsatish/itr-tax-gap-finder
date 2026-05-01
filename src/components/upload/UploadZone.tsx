"use client";

import { useRef, useState } from "react";

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

export function UploadZone({ onFileSelected, disabled = false }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragActive(e.type === "dragenter" || e.type === "dragover");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (disabled) return;

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      onFileSelected(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files[0]) {
      onFileSelected(files[0]);
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        isDragActive
          ? "border-blue-500 bg-blue-50"
          : "border-gray-300 hover:border-gray-400 bg-gray-50"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      onClick={() => !disabled && fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
      />

      <div className="text-4xl mb-3">📄</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Upload Your ITR JSON File
      </h3>
      <p className="text-gray-600 mb-4">
        Drag and drop your ITR JSON file here, or click to browse
      </p>

      <details className="inline-block text-left text-sm text-gray-700 bg-blue-50 border border-blue-200 rounded p-3">
        <summary className="cursor-pointer font-medium text-blue-900">
          📍 How to download your ITR JSON
        </summary>
        <div className="mt-3 space-y-2 text-blue-800">
          <p>1. Visit <a href="https://incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="underline">incometax.gov.in</a></p>
          <p>2. Log in to your e-Filing account</p>
          <p>3. Go to "e-File" → "View Filed Returns"</p>
          <p>4. Select your assessment year and click "Download JSON"</p>
          <p>5. Upload the downloaded file here</p>
        </div>
      </details>

      <p className="text-xs text-gray-500 mt-4">Max file size: 5MB</p>
    </div>
  );
}
