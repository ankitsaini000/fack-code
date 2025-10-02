import React from 'react';
import { X, FileText, Calendar, User, CheckCircle, Clock, XCircle, Download, Image as ImageIcon, Video, Eye } from 'lucide-react';
import { format } from 'date-fns';

interface SubmittedWork {
  _id: string;
  title?: string;
  description?: string;
  type?: string;
  status?: 'pending' | 'approved' | 'rejected';
  profileId?: string;
  profileName?: string;
  profileUsername?: string;
  files?: Array<{
    _id?: string;
    filename?: string;
    originalname?: string;
    url?: string;
    fileType?: string;
    size?: number;
    fileSize?: number;
    mimetype?: string;
    path?: string;
  }>;
  submittedAt?: string;
  createdAt?: string;
  reviewedAt?: string;
  feedback?: string;
  rejectionReason?: string;
  creatorId?: string;
  workTitle?: string;
  workDescription?: string;
  workType?: string;
  submissionStatus?: string;
  orderNumber?: string;
  service?: string;
  amount?: number;
  orderStatus?: string;
  paymentReleased?: boolean;
  revisionRequested?: boolean;
  revisionNotes?: string;
  approvalStatus?: string;
  submissionDate?: string;
  clientFeedback?: string;
}

interface SubmittedWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  work: SubmittedWork | null;
}

export default function SubmittedWorkModal({ 
  isOpen, 
  onClose, 
  work 
}: SubmittedWorkModalProps) {
  
  // Component ready
  
  if (!isOpen || !work) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5" />;
      case 'rejected':
        return <XCircle className="w-5 h-5" />;
      case 'pending':
        return <Clock className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getFileIcon = (fileType: string | undefined) => {
    if (!fileType) return <FileText className="w-5 h-5" />;
    if (fileType.startsWith('image/')) return <ImageIcon className="w-5 h-5" />;
    if (fileType.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <FileText className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownload = (file: any) => {
    if (!file.url) {
      alert('File URL not available for download');
      return;
    }
    
    try {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.filename || file.originalname || 'download';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading file:', error);
      alert('Error downloading file. Please try again.');
    }
  };

  const handleViewFile = (file: any) => {
    if (!file.url) {
      alert('File URL not available for viewing');
      return;
    }
    
    try {
      window.open(file.url, '_blank');
    } catch (error) {
      console.error('Error opening file:', error);
      alert('Error opening file. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-t-xl px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {work.title || work.workTitle || 'Untitled Work'}
            </h2>
            <div className="flex items-center mt-1">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(work.status || work.submissionStatus || work.approvalStatus || 'pending')}`}>
                {getStatusIcon(work.status || work.submissionStatus || work.approvalStatus || 'pending')}
                <span className="ml-1 capitalize">{work.status || work.submissionStatus || work.approvalStatus || 'pending'}</span>
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Work Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Title</label>
                  <p className="text-gray-900">{work.title || work.workTitle || 'Untitled Work'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Type</label>
                  <p className="text-gray-900 capitalize">{(work.type || work.workType || 'general').replace('_', ' ')}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Description</label>
                  <p className="text-gray-900">{work.description || work.workDescription || 'No description provided'}</p>
                </div>
                {work.orderNumber && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Order ID</label>
                    <p className="text-gray-900 font-mono text-sm bg-gray-100 px-2 py-1 rounded">{work.orderNumber}</p>
                  </div>
                )}
                {work.service && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Service</label>
                    <p className="text-gray-900 capitalize">{work.service.replace('_', ' ')}</p>
                  </div>
                )}
                {work.amount && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Amount</label>
                    <p className="text-gray-900 font-semibold text-green-600">₹{work.amount}</p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(work.status || work.submissionStatus || work.approvalStatus || 'pending')}`}>
                      {getStatusIcon(work.status || work.submissionStatus || work.approvalStatus || 'pending')}
                      <span className="ml-1 capitalize">{work.status || work.submissionStatus || work.approvalStatus || 'pending'}</span>
                    </span>
                  </div>
                </div>
                {work.profileName && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Submitted For</label>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-gray-500" />
                      <span className="text-gray-900">{work.profileName} (@{work.profileUsername})</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">Submitted</p>
                    <p className="text-gray-900">{format(new Date(work.submittedAt || work.createdAt || new Date()), 'MMM d, yyyy HH:mm')}</p>
                  </div>
                </div>
                {work.reviewedAt && (
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Reviewed</p>
                      <p className="text-gray-900">{format(new Date(work.reviewedAt), 'MMM d, yyyy HH:mm')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Files Section */}
          {work.files && work.files.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Attached Files ({work.files.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {work.files.map((file) => (
                  <div key={file._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getFileIcon(file.fileType || file.mimetype)}
                        <span className="font-medium text-gray-900 truncate">{file.filename || file.originalname || 'Unknown file'}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewFile(file)}
                          className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                          title="View File"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(file)}
                          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                          title="Download File"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{formatFileSize(file.size || file.fileSize || 0)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feedback Section */}
          {work.feedback && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Feedback</h3>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-gray-900">{work.feedback}</p>
              </div>
            </div>
          )}

          {/* Rejection Reason */}
          {work.rejectionReason && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rejection Reason</h3>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-900">{work.rejectionReason}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
