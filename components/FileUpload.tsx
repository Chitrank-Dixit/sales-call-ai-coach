
import React, { useState, useCallback } from 'react';
import { UploadIcon } from './icons';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, []);
  
  const processFile = (file: File) => {
      if (file && file.type.startsWith('audio/')) {
        setFileName(file.name);
        onFileUpload(file);
      } else {
        alert('Please upload a valid audio file.');
      }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const borderColor = isDragging ? 'border-brand-primary' : 'border-base-300';

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-8 bg-base-200 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-center text-content-100 mb-2">Upload Your Sales Call</h2>
      <p className="text-center text-content-200 mb-6">Get instant AI-powered feedback and analysis.</p>
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 ${borderColor} border-dashed rounded-lg cursor-pointer transition-colors duration-200 ease-in-out`}
      >
        <div className="text-center">
          <UploadIcon className="mx-auto h-12 w-12 text-content-200" />
          <p className="mt-2 text-content-100"><span className="font-semibold">Click to upload</span> or drag and drop</p>
          <p className="text-xs text-content-200">MP3, WAV, M4A, etc.</p>
        </div>
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept="audio/*"
          onChange={handleFileChange}
          disabled={isLoading}
        />
      </div>
      {fileName && !isLoading && (
        <div className="mt-4 text-center text-sm text-brand-secondary">
          File selected: {fileName}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
