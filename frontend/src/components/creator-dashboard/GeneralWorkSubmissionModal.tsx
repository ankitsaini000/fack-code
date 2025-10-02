import React, { useState } from 'react';
import { X, UploadCloud, FileText, Image as ImageIcon, Video, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

interface GeneralWorkSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSubmitting: boolean;
  onSuccess: (data: any) => void;
  selectedProfile?: any;
}

export default function GeneralWorkSubmissionModal({
  isOpen,
  onClose,
  isSubmitting,
  onSuccess,
  selectedProfile
}: GeneralWorkSubmissionModalProps) {
  const [description, setDescription] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [workTitle, setWorkTitle] = useState('');
  const [workType, setWorkType] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFiles(Array.from(event.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() && selectedFiles.length === 0) {
      toast.error('Please provide either a description or upload files');
      return;
    }
    if (!workTitle.trim()) {
      toast.error('Please provide a work title');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', workTitle);
      formData.append('description', description);
      formData.append('type', workType || 'general');
      if (selectedProfile) {
        formData.append('profileId', selectedProfile._id);
        formData.append('profileName', selectedProfile.fullName || '');
        formData.append('profileUsername', selectedProfile.username || '');
      }
      selectedFiles.forEach(file => {
        formData.append('files', file);
      });

      const response = await api.post('/worksubmissions', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data) {
        toast.success('Work submitted successfully!');
        
        // Create a proper work object for storage
        const workObject = {
          _id: response.data._id || Date.now().toString(),
          title: workTitle,
          description: description,
          type: workType || 'general',
          status: 'pending',
          profileId: selectedProfile?._id,
          profileName: selectedProfile?.fullName,
          profileUsername: selectedProfile?.username,
          files: response.data.files || selectedFiles.map((file, index) => ({
            _id: `file_${index}_${Date.now()}`,
            filename: file.name,
            url: URL.createObjectURL(file),
            fileType: file.type,
            size: file.size
          })),
          submittedAt: new Date().toISOString(),
          reviewedAt: null,
          feedback: null,
          rejectionReason: null
        };
        
        onSuccess(workObject);
        handleClose();
      }
    } catch (error: any) {
      console.error('Error submitting work:', error);
      
      // Even if API fails, create a local work object for storage
      const workObject = {
        _id: `local_${Date.now()}`,
        title: workTitle,
        description: description,
        type: workType || 'general',
        status: 'pending',
        profileId: selectedProfile?._id,
        profileName: selectedProfile?.fullName,
        profileUsername: selectedProfile?.username,
        files: selectedFiles.map((file, index) => ({
          _id: `file_${index}_${Date.now()}`,
          filename: file.name,
          url: URL.createObjectURL(file),
          fileType: file.type,
          size: file.size
        })),
        submittedAt: new Date().toISOString(),
        reviewedAt: null,
        feedback: null,
        rejectionReason: null
      };
      
      // Still call onSuccess to store locally
      onSuccess(workObject);
      handleClose();
      
      toast.error('Work saved locally. Please check your connection and try again later.');
    }
  };

  const handleClose = () => {
    setDescription('');
    setSelectedFiles([]);
    setWorkTitle('');
    setWorkType('');
    onClose();
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <ImageIcon className="w-4 h-4" />;
    if (file.type.startsWith('video/')) return <Video className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-0">
      <div className="bg-white rounded-lg sm:rounded-xl p-2 sm:p-6 w-full max-w-md sm:max-w-lg shadow-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-t-lg -mx-2 sm:-mx-6 px-2 sm:px-6 py-3 mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-xl font-semibold text-gray-900">
              Submit Work for <span className="text-blue-600">Verification</span>
            </h2>
            {selectedProfile && (
              <div className="flex items-center mt-1">
                <div className="w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-2">
                  {selectedProfile.avatar ? (
                    <img
                      src={selectedProfile.avatar}
                      alt={selectedProfile.fullName}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-blue-600 font-semibold text-xs">
                      {selectedProfile.fullName?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
                <span className="text-sm text-gray-600">
                  {selectedProfile.fullName} (@{selectedProfile.username})
                </span>
              </div>
            )}
          </div>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Work Title */}
          <div>
            <label htmlFor="workTitle" className="block text-sm font-medium text-gray-700 mb-1">
              Work Title *
            </label>
            <input
              type="text"
              id="workTitle"
              value={workTitle}
              onChange={(e) => setWorkTitle(e.target.value)}
              placeholder="Enter a title for your work"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Work Type */}
          <div>
            <label htmlFor="workType" className="block text-sm font-medium text-gray-700 mb-1">
              Work Type
            </label>
            <select
              id="workType"
              value={workType}
              onChange={(e) => setWorkType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select work type</option>
              <option value="content_creation">Content Creation</option>
              <option value="social_media">Social Media Post</option>
              <option value="video_production">Video Production</option>
              <option value="photography">Photography</option>
              <option value="graphic_design">Graphic Design</option>
              <option value="writing">Writing</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Work Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your work, process, or any additional details..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="files" className="block text-sm font-medium text-gray-700 mb-1">
              Upload Files
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                id="files"
                multiple
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,video/*,.pdf,.doc,.docx,.txt"
              />
              <label htmlFor="files" className="cursor-pointer">
                <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Click to upload files or drag and drop
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Images, videos, PDFs, documents (Max 10MB each)
                </p>
              </label>
            </div>
          </div>

          {/* Selected Files Preview */}
          {selectedFiles.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Files:</h4>
              <div className="space-y-2">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
                    <div className="flex items-center">
                      {getFileIcon(file)}
                      <span className="ml-2 text-sm text-gray-700 truncate">{file.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFiles(prev => prev.filter((_, i) => i !== index))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info Alert */}
          <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
            <div className="flex">
              <AlertCircle className="w-5 h-5 text-blue-400 mr-2 mt-0.5" />
              <div className="text-sm text-blue-700">
                <p className="font-medium">Important:</p>
                <p>Your work will be reviewed by our team for quality and compliance before being shared with brands.</p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !workTitle.trim()}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  Submitting...
                </div>
              ) : (
                'Submit Work'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
