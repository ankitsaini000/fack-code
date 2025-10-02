import React, { useState } from 'react';
import { X, UploadCloud, FileText, Image as ImageIcon, Video, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

interface SubmitWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (orderId: string, title: string, description: string, files: File[]) => void;
  orderId: string;
  isSubmitting: boolean;
  onSuccess: (data: any) => void;
}

export default function SubmitWorkModal({
  isOpen,
  onClose,
  onSubmit,
  orderId,
  isSubmitting,
  onSuccess
}: SubmitWorkModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadedFileUrls, setUploadedFileUrls] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      
      // Validate file sizes (max 10MB per file)
      const maxSize = 10 * 1024 * 1024; // 10MB
      const oversizedFiles = files.filter(file => file.size > maxSize);
      
      if (oversizedFiles.length > 0) {
        toast.error(`Some files are too large. Maximum size is 10MB per file.`);
        return;
      }
      
      // Validate total size (max 50MB total)
      const totalSize = files.reduce((sum, file) => sum + file.size, 0);
      const maxTotalSize = 50 * 1024 * 1024; // 50MB
      
      if (totalSize > maxTotalSize) {
        toast.error(`Total file size is too large. Maximum total size is 50MB.`);
        return;
      }
      
      setSelectedFiles(files);
      toast.success(`Selected ${files.length} file(s) for upload`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Please provide a title for your work');
      return;
    }
    
    if (!description.trim() && selectedFiles.length === 0) {
      toast.error('Please provide either a description or upload files');
      return;
    }

    try {
      setUploadingFiles(true);
      
      // Show loading message with progress if files are being uploaded
      if (selectedFiles.length > 0) {
        const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);
        const sizeInMB = (totalSize / (1024 * 1024)).toFixed(1);
        toast.loading(`Uploading ${selectedFiles.length} file(s) (${sizeInMB}MB) to Cloudinary...`, { 
          id: 'upload-files',
          duration: 0 // Don't auto-dismiss
        });
      }

      // Call the onSubmit function - the backend will handle Cloudinary upload
      await onSubmit(orderId, title, description, selectedFiles);
      
      // Dismiss loading toast on success
      if (selectedFiles.length > 0) {
        toast.dismiss('upload-files');
      }
      
    } catch (error) {
      console.error('Error submitting work:', error);
      toast.dismiss('upload-files');
      toast.error('Failed to submit work. Please try again.');
    } finally {
      setUploadingFiles(false);
    }
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    setSelectedFiles([]);
    setUploadedFileUrls([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-0">
      <div className="bg-white rounded-lg sm:rounded-xl p-2 sm:p-6 w-full max-w-xs sm:max-w-md shadow-lg">
        {/* Accent header */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-t-lg -mx-2 sm:-mx-6 px-2 sm:px-6 py-3 mb-4 flex items-center justify-between">
          <h2 className="text-base sm:text-xl font-semibold text-gray-900">Submit Work for <span className="text-blue-600">Order #{orderId.slice(-6)}</span></h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 ml-2"
            disabled={isSubmitting || uploadingFiles}
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <label htmlFor="title" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Work Title *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 text-xs sm:text-sm"
              placeholder="Enter a title for your work submission"
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Project Description / Notes
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 text-xs sm:text-sm"
              rows={4}
              placeholder="Describe the completed work, provide instructions for the client, etc."
            />
          </div>
          <div>
            <label htmlFor="files" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
              Upload Files (Images, Videos, Documents)
            </label>
            <input
              type="file"
              id="files"
              multiple
              onChange={handleFileChange}
              disabled={uploadingFiles}
              className="block w-full text-xs sm:text-sm text-gray-500 file:mr-2 sm:file:mr-4 file:py-1.5 sm:file:py-2 file:px-3 sm:file:px-4 file:rounded-full file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
            />
            {selectedFiles.length > 0 && (
              <div className="mt-2 bg-blue-50 border border-blue-100 rounded p-2 text-xs sm:text-sm text-blue-700">
                <span className="font-medium">Selected files:</span> {selectedFiles.map(file => file.name).join(', ')}
              </div>
            )}
            {uploadingFiles && (
              <div className="mt-2 flex items-center text-blue-600 text-xs sm:text-sm">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading files to Cloudinary...
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm text-gray-700 hover:bg-gray-50"
              disabled={isSubmitting || uploadingFiles}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || uploadingFiles || !title.trim() || (!description.trim() && selectedFiles.length === 0)}
              className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md text-xs sm:text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting || uploadingFiles ? (
                <>
                  <Loader2 className="animate-spin h-4 w-4 mr-2 text-white" />
                  {uploadingFiles ? 'Uploading...' : 'Submitting...'}
                </>
              ) : (
                'Submit for Approval'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 