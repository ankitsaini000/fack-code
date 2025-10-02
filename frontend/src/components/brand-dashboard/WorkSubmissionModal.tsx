'use client';

import { useState } from 'react';
import { X, Download, CheckCircle, XCircle, FileText, Loader2, DollarSign, Eye, Image as ImageIcon, Video, Calendar, User, Clock } from 'lucide-react';
import { WorkSubmission } from '@/types/workSubmission';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

interface WorkSubmissionModalProps {
  submission: WorkSubmission;
  onClose: () => void;
  onApprove: (submissionId: string) => void;
  onReject: (submissionId: string, rejectionReason: string) => void;
  onReleasePayment?: (submissionId: string) => void;
}

export default function WorkSubmissionModal({
  submission,
  onClose,
  onApprove,
  onReject,
  onReleasePayment
}: WorkSubmissionModalProps) {
  const [showRejectionInput, setShowRejectionInput] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isReleasingPayment, setIsReleasingPayment] = useState(false);

  const handleApprove = () => {
    onApprove(submission._id);
  };

  const handleReject = () => {
    if (showRejectionInput) {
      onReject(submission._id, rejectionReason);
    } else {
      setShowRejectionInput(true);
    }
  };

  const handleReleasePayment = async () => {
    if (onReleasePayment) {
      setIsReleasingPayment(true);
      try {
        console.log('Attempting to release payment for submission:', submission._id);
        await onReleasePayment(submission._id);
        console.log('Payment release successful.');
        toast.success('Payment Released successfully', {
          duration: 5000,
          position: 'top-center',
          style: {
            background: '#10B981',
            color: '#fff',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }
        });
      } catch (error) {
        console.error('Payment release failed:', error);
        toast.error('Failed to release payment. Please try again.', {
          duration: 5000,
          position: 'top-center',
          style: {
            background: '#EF4444',
            color: '#fff',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }
        });
      } finally {
        setIsReleasingPayment(false);
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimetype: string | undefined | null) => {
    if (!mimetype) return <FileText className="w-5 h-5" />;
    if (mimetype.startsWith('image/')) return <ImageIcon className="w-5 h-5" />;
    if (mimetype.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <FileText className="w-5 h-5" />;
  };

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
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleViewFile = (file: any) => {
    console.log('File object:', file);
    const fileUrl = file.url || file.path;
    console.log('File URL:', fileUrl);
    if (fileUrl) {
      window.open(fileUrl, '_blank');
    } else {
      toast.error('File URL not available');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-t-xl px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Work Submission Details
            </h2>
            <div className="flex items-center mt-1">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(submission.approvalStatus)}`}>
                {getStatusIcon(submission.approvalStatus)}
                <span className="ml-1 capitalize">{submission.approvalStatus}</span>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Title</label>
                  <p className="text-gray-900 font-medium">{submission.title || 'Untitled Work'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Order ID</label>
                  <p className="text-gray-900">{submission.order?.orderID || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Service</label>
                  <p className="text-gray-900 capitalize">{submission.order?.service || 'Unknown Service'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Description</label>
                  <p className="text-gray-900">{submission.description || 'No description provided'}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">Submitted</p>
                    <p className="text-gray-900">{format(new Date(submission.createdAt), 'MMM d, yyyy HH:mm')}</p>
                  </div>
                </div>
                {submission.approvalStatus === 'approved' && (
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Approved</p>
                      <p className="text-gray-900">Work has been approved</p>
                    </div>
                  </div>
                )}
                {submission.approvalStatus === 'rejected' && (
                  <div className="flex items-center">
                    <XCircle className="w-4 h-4 mr-2 text-red-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">Rejected</p>
                      <p className="text-gray-900">Work has been rejected</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Files Section */}
          {submission.files && submission.files.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Attached Files ({submission.files.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {submission.files.map((file) => (
                  <div key={file._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getFileIcon(file.mimetype)}
                        <span className="font-medium text-gray-900 truncate">{file.filename}</span>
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
                          onClick={() => {
                            const fileUrl = file.url || file.path;
                            if (fileUrl) {
                              window.open(fileUrl, '_blank');
                            } else {
                              toast.error('File URL not available');
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                          title="Download File"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejection Reason */}
          {submission.approvalStatus === 'rejected' && submission.rejectionReason && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rejection Reason</h3>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-900">{submission.rejectionReason}</p>
              </div>
            </div>
          )}

          {/* Rejection Input */}
            {showRejectionInput && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <label htmlFor="rejectionReason" className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Rejection
                </label>
                <textarea
                  id="rejectionReason"
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Please provide a reason for rejecting this submission..."
                />
              </div>
            )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            {submission.approvalStatus === 'pending' && (
              <>
                <button
                  onClick={handleReject}
                  className="flex items-center px-6 py-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                >
                  <XCircle className="w-5 h-5 mr-2" />
                  {showRejectionInput ? 'Confirm Rejection' : 'Reject'}
                </button>
                <button
                  onClick={handleApprove}
                  className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Approve
                </button>
              </>
            )}

            {submission.approvalStatus === 'approved' && onReleasePayment && (
                <button
                  onClick={handleReleasePayment}
                  disabled={isReleasingPayment || submission.paymentReleased}
                className={`flex items-center px-6 py-2 rounded-lg transition-colors ${
                    isReleasingPayment || submission.paymentReleased
                    ? 'bg-gray-400 cursor-not-allowed text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                >
                  {isReleasingPayment ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Releasing Payment...
                    </>
                  ) : (
                    <>
                      <DollarSign className="w-5 h-5 mr-2" />
                    {submission.paymentReleased ? 'Payment Released' : 'Release Payment'}
                    </>
                  )}
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 