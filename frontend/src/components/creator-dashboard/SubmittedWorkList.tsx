import React from 'react';
import { FileText, Calendar, User, CheckCircle, Clock, XCircle, Eye, Download, Image as ImageIcon, Video } from 'lucide-react';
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

interface SubmittedWorkListProps {
  submittedWork: SubmittedWork[];
  loading: boolean;
  onViewWork: (work: SubmittedWork) => void;
}

export default function SubmittedWorkList({ 
  submittedWork, 
  loading, 
  onViewWork 
}: SubmittedWorkListProps) {
  
  console.log('SubmittedWorkList received data:', submittedWork);
  console.log('SubmittedWorkList loading state:', loading);
  
  const getStatusColor = (status: string) => {
    const normalizedStatus = status?.toLowerCase();
    switch (normalizedStatus) {
      case 'approved':
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
      case 'declined':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <ImageIcon className="w-4 h-4" />;
    if (fileType.startsWith('video/')) return <Video className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="text-center py-6 sm:py-10">
        <div className="animate-spin w-6 h-6 sm:w-8 sm:h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-3 sm:mb-4"></div>
        <p className="text-gray-500 text-xs sm:text-sm">Loading submitted work...</p>
      </div>
    );
  }

  if (submittedWork.length === 0) {
    return (
      <div className="text-center py-6 sm:py-10">
        <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
          <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
        </div>
        <h3 className="text-sm sm:text-lg font-medium text-gray-900 mb-2">No Submitted Work</h3>
        <p className="text-gray-500 text-xs sm:text-sm">
          You haven't submitted any work yet. Submit work to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {submittedWork.map((work) => (
        <div
          key={work._id}
          className="bg-white rounded-lg border border-gray-200 p-3 sm:p-5 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onViewWork(work)}
        >
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 sm:space-x-3 mb-1.5 sm:mb-2">
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900">
                  {work.title || work.workTitle || 'Untitled Work'}
                </h3>
                <span className={`inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border ${getStatusColor(work.status || work.submissionStatus || work.approvalStatus || 'pending')}`}>
                  {getStatusIcon(work.status || work.submissionStatus || work.approvalStatus || 'pending')}
                  <span className="ml-1 capitalize">{work.status || work.submissionStatus || work.approvalStatus || 'pending'}</span>
                </span>
              </div>
              
              {work.profileName && (
                <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2">
                  <User className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  <span>For: {work.profileName} (@{work.profileUsername})</span>
                  {work.orderNumber && (
                    <span className="ml-2 text-[10px] sm:text-xs bg-gray-100 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
                      Order: {work.orderNumber}
                    </span>
                  )}
                  {work.amount && (
                    <span className="ml-2 text-[10px] sm:text-xs bg-green-100 text-green-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
                      ₹{work.amount}
                    </span>
                  )}
                </div>
              )}
              
              <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">
                {work.description || work.workDescription || 'No description provided'}
              </p>
              
              <div className="flex items-center text-[10px] sm:text-xs text-gray-500 space-x-3 sm:space-x-4">
                <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Submitted: {format(new Date(work.submittedAt || work.createdAt || new Date()), 'MMM d, yyyy')}</span>
                </div>
                {work.reviewedAt && (
                  <div className="flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    <span>Reviewed: {format(new Date(work.reviewedAt), 'MMM d, yyyy')}</span>
                  </div>
                )}
                {work.paymentReleased && (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    <span>Payment Released</span>
                  </div>
                )}
                {work.revisionRequested && (
                  <div className="flex items-center text-orange-600">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>Revision Requested</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewWork(work);
                }}
                className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 transition-colors"
                title="View Details"
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
          
          {/* Files Preview */}
          {work.files && work.files.length > 0 && (
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs sm:text-sm font-medium text-gray-700">Attached Files ({work.files.length})</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {work.files.slice(0, 3).map((file, index) => (
                  <div
                    key={file._id || index}
                    className="flex items-center space-x-2 bg-gray-50 rounded-md px-2.5 py-1.5 text-xs sm:text-sm"
                  >
                    {getFileIcon(file.fileType || 'application/octet-stream')}
                    <span className="text-gray-700 truncate max-w-32">{file.filename || file.originalname || 'Unknown file'}</span>
                    <span className="text-gray-500 text-[10px] sm:text-xs">{formatFileSize(file.size || file.fileSize || 0)}</span>
                  </div>
                ))}
                {work.files.length > 3 && (
                  <div className="flex items-center bg-gray-100 rounded-md px-2.5 py-1.5 text-xs sm:text-sm text-gray-600">
                    +{work.files.length - 3} more
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Feedback Section */}
          {work.feedback && (
            <div className="border-t border-gray-100 pt-4 mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Feedback</h4>
              <p className="text-sm text-gray-600 bg-gray-50 rounded-md p-3">
                {work.feedback}
              </p>
            </div>
          )}
          
          {/* Revision Notes Section */}
          {work.revisionNotes && (
            <div className="border-t border-gray-100 pt-4 mt-4">
              <h4 className="text-sm font-medium text-orange-700 mb-2">Revision Notes</h4>
              <p className="text-sm text-orange-600 bg-orange-50 rounded-md p-3">
                {work.revisionNotes}
              </p>
            </div>
          )}
          
          {work.rejectionReason && (
            <div className="border-t border-gray-100 pt-4 mt-4">
              <h4 className="text-sm font-medium text-red-700 mb-2">Rejection Reason</h4>
              <p className="text-sm text-red-600 bg-red-50 rounded-md p-3">
                {work.rejectionReason}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
