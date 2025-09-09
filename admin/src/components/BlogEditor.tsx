"use client";

import React, { useState, useRef } from 'react';
import { CreateBlogPost } from '../types/blog';
import { uploadBlogImage, deleteBlogImage } from '../services/blogImageApi';

interface BlogEditorProps {
  initialData?: Partial<CreateBlogPost>;
  onSave: (data: CreateBlogPost) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const BlogEditor: React.FC<BlogEditorProps> = ({
  initialData,
  onSave,
  onCancel,
  isLoading = false
}) => {
  const [formData, setFormData] = useState<CreateBlogPost>({
    title: initialData?.title || '',
    content: initialData?.content || '',
    excerpt: initialData?.excerpt || '',
    author: initialData?.author || 'Admin User',
    authorEmail: initialData?.authorEmail || 'admin@example.com',
    status: initialData?.status || 'draft',
    tags: initialData?.tags || [],
    category: initialData?.category || '',
    featuredImage: initialData?.featuredImage || ''
  });

  const [tagInput, setTagInput] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imagePublicId, setImagePublicId] = useState<string | null>(null);
  const [localImagePreview, setLocalImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: keyof CreateBlogPost, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('Image size must be less than 10MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      // Create local preview immediately
      const reader = new FileReader();
      reader.onload = (e) => {
        setLocalImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      setIsUploadingImage(true);
      
      try {
        const response = await uploadBlogImage(file);
        console.log('Upload response:', response);
        
        if (response.success && response.data) {
          console.log('Full response data:', JSON.stringify(response.data, null, 2));
          // Try different possible property names for the image URL
          const imageUrl = response.data.imageUrl || response.data.url || response.data.image_url || response.data.publicUrl;
          const publicId = response.data.publicId || response.data.public_id || response.data.id;
          
          console.log('Extracted imageUrl:', imageUrl);
          console.log('Extracted publicId:', publicId);
          
          if (imageUrl) {
            setFormData(prev => ({
              ...prev,
              featuredImage: imageUrl
            }));
            if (publicId) {
              setImagePublicId(publicId);
            }
            console.log('Form data updated with image URL:', imageUrl);
            // Clear local preview since we now have server URL
            setLocalImagePreview(null);
          } else {
            console.error('No image URL found in response data:', response.data);
            console.log('Keeping local preview since server upload failed to return URL');
            // Don't show alert, just keep the local preview
            // alert('Upload successful but no image URL returned');
          }
        } else {
          console.error('Upload failed or invalid response:', response);
          alert('Failed to upload image: ' + (response.message || 'Unknown error'));
        }
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image. Please try again.');
      } finally {
        setIsUploadingImage(false);
        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  const handleRemoveImage = async () => {
    if (imagePublicId) {
      try {
        await deleteBlogImage(imagePublicId);
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
    
    setFormData(prev => ({
      ...prev,
      featuredImage: ''
    }));
    setImagePublicId(null);
    setLocalImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title.trim() && formData.content.trim()) {
      onSave(formData);
    }
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '24px',
      background: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
        paddingBottom: '20px',
        borderBottom: '2px solid #f3f4f6'
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#111827',
          margin: 0,
          background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          {initialData ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h1>
        <button
          onClick={onCancel}
          style={{
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            color: '#6b7280',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#e5e7eb';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = '#f3f4f6';
          }}
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '24px' }}>
          {/* Title */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px'
            }}>
              Blog Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Enter a compelling blog title..."
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '500',
                background: '#ffffff',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
              }}
              required
            />
          </div>

          {/* Category and Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Business">Business</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Health">Health</option>
                <option value="Education">Education</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>
            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value as 'draft' | 'published')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '16px',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px'
            }}>
              Excerpt
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => handleInputChange('excerpt', e.target.value)}
              placeholder="Write a brief summary of your blog post..."
              rows={3}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                background: '#ffffff',
                resize: 'vertical',
                fontFamily: 'inherit',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
              }}
            />
          </div>

          {/* Tags */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px'
            }}>
              Tags
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add a tag..."
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '14px',
                  background: '#ffffff'
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddTag}
                style={{
                  background: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#1d4ed8';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#2563eb';
                }}
              >
                Add
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                    color: '#ffffff',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      border: 'none',
                      color: '#ffffff',
                      borderRadius: '50%',
                      width: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: '10px'
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Featured Image */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px'
            }}>
              Featured Image
              {formData.featuredImage && (
                <span style={{ 
                  fontSize: '12px', 
                  color: '#6b7280', 
                  marginLeft: '8px',
                  fontWeight: 'normal'
                }}>
                  (URL: {formData.featuredImage.substring(0, 50)}...)
                </span>
              )}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => !isUploadingImage && fileInputRef.current?.click()}
                style={{
                  border: '2px dashed #d1d5db',
                  borderRadius: '8px',
                  padding: formData.featuredImage ? '0' : '24px',
                  textAlign: 'center',
                  cursor: isUploadingImage ? 'not-allowed' : 'pointer',
                  transition: 'border-color 0.2s',
                  background: '#f9fafb',
                  opacity: isUploadingImage ? 0.6 : 1,
                  minHeight: formData.featuredImage ? '200px' : 'auto',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  if (!isUploadingImage) {
                    e.currentTarget.style.borderColor = '#2563eb';
                    // Show overlay text when hovering over the container
                    const overlay = e.currentTarget.querySelector('[data-overlay]') as HTMLElement;
                    if (overlay) {
                      overlay.style.opacity = '1';
                    }
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  // Hide overlay text when leaving the container
                  const overlay = e.currentTarget.querySelector('[data-overlay]') as HTMLElement;
                  if (overlay) {
                    overlay.style.opacity = '0';
                  }
                }}
              >
                {isUploadingImage ? (
                  <div style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      border: '2px solid #2563eb',
                      borderTop: '2px solid transparent',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 12px auto'
                    }}></div>
                    <p style={{ margin: 0, color: '#2563eb', fontWeight: '600' }}>
                      Uploading image...
                    </p>
                  </div>
                ) : (formData.featuredImage || localImagePreview) ? (
                  <>
                    <img
                      src={localImagePreview || formData.featuredImage}
                      alt="Featured image preview"
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: '6px'
                      }}
                      onLoad={() => console.log('Image loaded successfully:', localImagePreview || formData.featuredImage)}
                      onError={(e) => console.error('Image failed to load:', localImagePreview || formData.featuredImage, e)}
                    />
                    <div 
                      data-overlay
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        background: 'rgba(0, 0, 0, 0.7)',
                        color: '#ffffff',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '600',
                        opacity: 0,
                        transition: 'opacity 0.2s',
                        pointerEvents: 'none'
                      }}
                    >
                      Click to change image
                    </div>
                  </>
                ) : (
                  <div>
                    <div style={{
                      fontSize: '48px',
                      marginBottom: '16px',
                      color: '#d1d5db'
                    }}>
                      📷
                    </div>
                    <p style={{ margin: '0 0 8px 0', color: '#6b7280', fontWeight: '500' }}>
                      Click to upload featured image
                    </p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                )}
              </div>
              
              {(formData.featuredImage || localImagePreview) && !isUploadingImage && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(239, 68, 68, 0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    color: '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.9)';
                  }}
                >
                  ×
                </button>
              )}
            </div>
            
            <style jsx>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>

          {/* Content */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '8px'
            }}>
              Blog Content *
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Write your blog content here... You can use markdown formatting."
              rows={15}
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                background: '#ffffff',
                resize: 'vertical',
                fontFamily: 'inherit',
                lineHeight: '1.6',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#2563eb';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
              }}
              required
            />
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'flex-end',
            paddingTop: '24px',
            borderTop: '2px solid #f3f4f6'
          }}>
            <button
              type="button"
              onClick={onCancel}
              style={{
                background: '#f3f4f6',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                color: '#6b7280',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#e5e7eb';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = '#f3f4f6';
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !formData.title.trim() || !formData.content.trim()}
              style={{
                background: isLoading ? '#9ca3af' : 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                color: '#ffffff',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}
              onMouseOver={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
                }
              }}
            >
              {isLoading ? 'Saving...' : (initialData ? 'Update Post' : 'Create Post')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BlogEditor;
