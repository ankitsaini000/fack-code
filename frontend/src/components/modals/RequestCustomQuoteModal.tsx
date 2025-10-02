import React, { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Target, MessageSquare, Plus, UploadCloud, Send, Zap, Info, UserCircle } from 'lucide-react';
import axios from 'axios';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import CSS for toast
import { getCategories } from '@/services/api';

interface RequestCustomQuoteModalProps {
  creatorId: string;
  creatorName: string;
  onClose: () => void;
}

interface Category {
  _id: string;
  name: string;
  subcategories: Array<{name: string}>;
  __v: number;
  createdAt: string;
  updatedAt: string;
}

const platformPreferences = ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Twitter', 'LinkedIn', 'Blog', 'Twitch', 'Other'];
const currencies = ['₹', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY'];
const eventTypes = ['Corporate Event', 'Product Launch', 'Conference', 'Workshop', 'Networking Event', 'Private Party', 'Other'];
const ageRanges = ['13-17', '18-24', '25-34', '35-44', '45-54', '55-64', '65+', 'All Ages'];
const genderOptions = ['Male', 'Female', 'Non-binary', 'All Genders'];

export default function RequestCustomQuoteModal({
  creatorId,
  creatorName,
  onClose,
}: RequestCustomQuoteModalProps) {
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [formData, setFormData] = useState({
    features: [] as string[],
    campaignObjective: 'Brand Awareness', // Default value since backend requires it
    category: '',
    platformPreference: [] as string[],
    contentGuidelines: '',
    attachments: [] as string[], // Storing URLs
    audienceTargeting: {
      ageRange: '',
      gender: '',
    },
    timeline: {
      startDate: '',
      endDate: '',
    },
    budget: {
      min: '',
      max: '',
    },
    additionalNotes: '',
    isPrivateEvent: false,
    eventDetails: {
      eventName: '',
      eventType: '',
      eventDate: '',
      eventLocation: '',
      expectedAttendance: '',
      eventDescription: '',
      specialRequirements: '',
    },
  });

  // New: Avatar URL (fallback to initials if not available)
  const creatorInitial = creatorName?.charAt(0).toUpperCase() || 'C';

  // New: Progress bar state (simple, since it's a single form)
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    // Calculate progress based on filled required fields
    let filled = 0;
    let total = 4; // Features, Guidelines, Timeline, Budget
    if (formData.features.length > 0) filled++;
    if (formData.contentGuidelines) filled++;
    if (formData.timeline.startDate && formData.timeline.endDate) filled++;
    if (formData.budget.min && formData.budget.max) filled++;
    setProgress(Math.round((filled / total) * 100));
  }, [formData]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const categoriesData = await getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching categories:', error);
        toast.error('Failed to load categories');
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...(prev as any)[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = e.target;
    setFormData((prev) => {
      const currentArray = (prev as any)[name] || [];
      if (checked) {
        return {
          ...prev,
          [name]: [...currentArray, value],
        };
      } else {
        return {
          ...prev,
          [name]: currentArray.filter((item: string) => item !== value),
        };
      }
    });
  };

  const handleAttachmentAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const input = e.target as HTMLInputElement;
      const url = input.value.trim();
      if (url && !formData.attachments.includes(url)) {
        setFormData((prev) => ({ ...prev, attachments: [...prev.attachments, url] }));
        input.value = '';
      }
    }
  };

  const handleAttachmentRemove = (urlToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((url) => url !== urlToRemove),
    }));
  };

  const handleFeatureAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const input = e.target as HTMLInputElement;
      const feature = input.value.trim();
      if (feature && !formData.features.includes(feature)) {
        setFormData((prev) => ({ ...prev, features: [...prev.features, feature] }));
        input.value = '';
      }
    }
  };

  const handleFeatureRemove = (featureToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((feature) => feature !== featureToRemove),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!isAuthenticated || !user) {
      toast.error('You must be logged in as a brand to request a quote.');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found. Please log in.');
        setLoading(false);
        return;
      }

      // Validate required fields
      console.log('Frontend validation check:');
      console.log('- features length:', formData.features.length);
      console.log('- contentGuidelines:', formData.contentGuidelines);
      console.log('- timeline.startDate:', formData.timeline.startDate);
      console.log('- timeline.endDate:', formData.timeline.endDate);
      console.log('- budget.min:', formData.budget.min);
      console.log('- budget.max:', formData.budget.max);
      
      if (formData.features.length === 0) {
        toast.error('Please add at least one feature for your campaign.');
        setLoading(false);
        return;
      }
      
      if (!formData.contentGuidelines.trim()) {
        toast.error('Please provide content guidelines.');
        setLoading(false);
        return;
      }
      
      if (!formData.timeline.startDate || !formData.timeline.endDate) {
        toast.error('Please select both start and end dates for your campaign.');
        setLoading(false);
        return;
      }
      
      if (!formData.budget.min || !formData.budget.max) {
        toast.error('Please provide both minimum and maximum budget amounts.');
        setLoading(false);
        return;
      }
      
      // Validate budget values are valid numbers
      const minBudget = parseFloat(formData.budget.min as string);
      const maxBudget = parseFloat(formData.budget.max as string);
      
      if (isNaN(minBudget) || isNaN(maxBudget)) {
        toast.error('Please enter valid numbers for budget amounts.');
        setLoading(false);
        return;
      }
      
      if (minBudget >= maxBudget) {
        toast.error('Maximum budget must be greater than minimum budget.');
        setLoading(false);
        return;
      }

      // Validate private event data if isPrivateEvent is true
      if (formData.isPrivateEvent) {
        if (!formData.eventDetails.eventName || !formData.eventDetails.eventType || 
            !formData.eventDetails.eventDate || !formData.eventDetails.eventLocation || 
            !formData.eventDetails.expectedAttendance || !formData.eventDetails.eventDescription) {
          toast.error('Please fill in all required private event details.');
          setLoading(false);
          return;
        }
      }

      const requestBody = {
        creatorId,
        promotionType: formData.features.length > 0 ? formData.features.join(', ') : 'Custom Features', // Send all features as comma-separated string
        features: formData.features, // Keep features array for future use
        campaignObjective: formData.campaignObjective,
        platformPreference: formData.platformPreference,
        contentFormat: [], // Default empty array since not collected in form
        contentGuidelines: formData.contentGuidelines,
        attachments: formData.attachments,
        audienceTargeting: {
          demographics: `${formData.audienceTargeting.ageRange} - ${formData.audienceTargeting.gender}`,
          interests: '',
          geography: ''
        },
        timeline: {
          startDate: new Date(formData.timeline.startDate),
          endDate: new Date(formData.timeline.endDate),
          deliveryDeadlines: ''
        },
        budget: {
          min: minBudget,
          max: maxBudget,
          currency: 'INR',
          compensationDetails: ''
        },
        additionalNotes: formData.additionalNotes,
        isPrivateEvent: formData.isPrivateEvent,
        eventDetails: formData.isPrivateEvent ? {
          eventName: formData.eventDetails.eventName,
          eventType: formData.eventDetails.eventType,
          eventDate: formData.eventDetails.eventDate,
          eventLocation: formData.eventDetails.eventLocation,
          expectedAttendance: parseInt(formData.eventDetails.expectedAttendance),
          eventDescription: formData.eventDetails.eventDescription,
          specialRequirements: formData.eventDetails.specialRequirements || '',
        } : undefined,
      };

      console.log('Sending request with data:', requestBody); // Debug log
      console.log('Features array:', formData.features);
      console.log('Timeline data:', formData.timeline);
      console.log('Budget data:', formData.budget);
      console.log('Full form data:', formData);
      console.log('Request URL:', `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/custom-quotes`);
      console.log('Request body keys:', Object.keys(requestBody));
      console.log('Request body values:', Object.values(requestBody));

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/custom-quotes`,
        requestBody,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('Response from server:', response.data); // Debug log

      setSuccess('Custom quote request sent successfully!');
      toast.success('Custom quote request sent successfully!');
      onClose();
    } catch (err: any) {
      console.error('Error sending custom quote request:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      console.error('Error headers:', err.response?.headers);
      const errorMessage = err.response?.data?.message || 'Failed to send custom quote request.';
      setError(errorMessage);
      toast.error(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      toast.warn('You must be logged in as a brand to request a custom quote.');
    }
  }, [isAuthenticated]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-900/80 via-purple-700/80 to-pink-500/80 flex items-center justify-center z-50 p-1 sm:p-2 md:p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-3xl max-h-[98vh] overflow-y-auto border border-purple-100 relative animate-fadeIn">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-t-3xl overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 p-4 sm:p-6 md:p-8 pb-3 sm:pb-4 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 rounded-t-2xl sm:rounded-t-3xl relative">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 text-xl sm:text-2xl md:text-3xl font-bold border-2 sm:border-4 border-purple-200">
              <UserCircle className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-purple-400" />
              <span className="absolute text-sm sm:text-base md:text-lg font-bold text-purple-700 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">{creatorInitial}</span>
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white flex items-center gap-1 sm:gap-2 drop-shadow-lg">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-yellow-300 animate-bounce" /> Request Custom Quote
              </h2>
              <p className="text-purple-100 text-xs sm:text-sm mt-1 font-medium drop-shadow">for <span className="font-bold text-white">{creatorName}</span></p>
            </div>
          </div>
          <button onClick={onClose} className="text-white hover:text-purple-200 p-1.5 sm:p-2 rounded-full hover:bg-purple-700/30 transition-colors absolute top-2 sm:top-4 right-2 sm:right-4">
            <X className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-3 sm:p-6 md:p-10 space-y-6 sm:space-y-8 md:space-y-10">
          {/* 1. Campaign Features */}
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">1</span>
              <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Campaign Features <span title='What specific features do you want in this campaign?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <input
                  type="text"
                  id="featureInput"
                  placeholder="Add a feature (e.g., Video editing, Logo integration, Brand mentions)"
                  onKeyDown={handleFeatureAdd}
                  className="flex-1 border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => {
                    const input = document.getElementById('featureInput') as HTMLInputElement;
                    const feature = input.value.trim();
                    if (feature && !formData.features.includes(feature)) {
                      setFormData((prev) => ({ ...prev, features: [...prev.features, feature] }));
                      input.value = '';
                    }
                  }}
                  className="p-2 sm:p-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg sm:rounded-xl hover:from-purple-600 hover:to-pink-600 transition-colors shadow-md"
                  title="Add feature"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {formData.features.map((feature, index) => (
                  <span key={index} className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium bg-purple-100 text-purple-800 border border-purple-200 shadow-sm">
                    {feature}
                    <button type="button" onClick={() => handleFeatureRemove(feature)} className="ml-1.5 sm:ml-2 -mr-1 text-purple-500 hover:text-purple-700 p-0.5 rounded-full hover:bg-purple-200 transition-colors">
                      <X className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500">Add specific features you want included in your campaign (e.g., video editing, logo integration, brand mentions, etc.)</p>
            </div>
            {/* Category Selection */}
            <div className="mt-4 sm:mt-6">
              <div className="relative">
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  disabled={categoriesLoading}
                  className="peer block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 text-sm sm:text-base bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="" disabled>
                    {categoriesLoading ? 'Loading categories...' : 'Select Category'}
                  </option>
                  {categories.map((category) => (
                    <option key={category._id || category.name} value={category.name}>{category.name}</option>
                  ))}
                </select>
                <label htmlFor="category" className="absolute left-3 sm:left-4 -top-2.5 sm:-top-3.5 bg-white px-1 text-xs text-purple-600 font-semibold transition-all peer-focus:-top-2.5 sm:peer-focus:-top-3.5 peer-focus:text-purple-700 peer-placeholder-shown:top-2.5 sm:peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 pointer-events-none">Category</label>
              </div>
            </div>
          </div>
          {/* 2. Platform & Content */}
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">2</span>
              <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Platform & Content <span title='Where and how should the content be delivered?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">Platform Preference</label>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg sm:rounded-xl">
                {platformPreferences.map((platform) => (
                  <label key={platform} className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded-full cursor-pointer text-xs sm:text-sm font-medium border transition-all ${formData.platformPreference.includes(platform) ? 'bg-purple-100 border-purple-400 text-purple-700 shadow' : 'bg-white border-gray-200 text-gray-600 hover:bg-purple-50'}`}>
                    <input
                      type="checkbox"
                      name="platformPreference"
                      value={platform}
                      checked={formData.platformPreference.includes(platform)}
                      onChange={handleCheckboxChange}
                      className="accent-purple-600 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-gray-300 focus:ring-purple-500"
                    />
                    {platform}
                  </label>
                ))}
              </div>
            </div>
          </div>
          {/* 3. Content Guidelines & Attachments */}
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">3</span>
              <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Content Guidelines <span title='Describe your expectations, tone, and requirements.'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
            </div>
            <textarea
              id="contentGuidelines"
              name="contentGuidelines"
              rows={3}
              value={formData.contentGuidelines}
              onChange={handleInputChange}
              required
              placeholder="Describe your content expectations, tone, key messages, any specific requirements or restrictions."
              className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-gray-50 transition-all"
            ></textarea>
            {/* Attachments */}
            <div className="mt-3 sm:mt-4">
              <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2 flex items-center gap-1">Attachments <span title='Add reference URLs (e.g., Google Drive, Dropbox, examples)'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></label>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <input
                  type="url"
                  id="attachmentInput"
                  placeholder="Add URL (e.g., Google Drive, Dropbox link, example content)"
                  onKeyDown={handleAttachmentAdd}
                  className="flex-1 border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => {
                    const input = document.getElementById('attachmentInput') as HTMLInputElement;
                    const url = input.value.trim();
                    if (url && !formData.attachments.includes(url)) {
                      setFormData((prev) => ({ ...prev, attachments: [...prev.attachments, url] }));
                      input.value = '';
                    }
                  }}
                  className="p-2 sm:p-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg sm:rounded-xl hover:from-purple-600 hover:to-pink-600 transition-colors shadow-md"
                  title="Add attachment URL"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="mt-2 sm:mt-3 flex flex-wrap gap-1.5 sm:gap-2">
                {formData.attachments.map((url, index) => (
                  <span key={index} className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium bg-purple-100 text-purple-800 border border-purple-200 shadow-sm">
                    {url.length > 30 ? `${url.substring(0, 27)}...` : url}
                    <button type="button" onClick={() => handleAttachmentRemove(url)} className="ml-1.5 sm:ml-2 -mr-1 text-purple-500 hover:text-purple-700 p-0.5 rounded-full hover:bg-purple-200 transition-colors">
                      <X className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-gray-500">Provide URLs to relevant files like brand guidelines, mood boards, or previous campaign examples.</p>
            </div>
          </div>
          {/* 4. Audience & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">4</span>
                <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Audience Targeting <span title='Who is your target audience?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="relative">
                  <select
                    id="ageRange"
                    name="audienceTargeting.ageRange"
                    value={formData.audienceTargeting.ageRange}
                    onChange={handleInputChange}
                    className="peer block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 text-sm sm:text-base bg-white"
                  >
                    <option value="" disabled>Select Age Range</option>
                    {ageRanges.map((age) => (
                      <option key={age} value={age}>{age}</option>
                    ))}
                  </select>
                  <label htmlFor="ageRange" className="absolute left-3 sm:left-4 -top-2.5 sm:-top-3.5 bg-white px-1 text-xs text-purple-600 font-semibold transition-all peer-focus:-top-2.5 sm:peer-focus:-top-3.5 peer-focus:text-purple-700 peer-placeholder-shown:top-2.5 sm:peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 pointer-events-none">Age Range</label>
                </div>
                <div className="relative">
                  <select
                    id="gender"
                    name="audienceTargeting.gender"
                    value={formData.audienceTargeting.gender}
                    onChange={handleInputChange}
                    className="peer block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 text-sm sm:text-base bg-white"
                  >
                    <option value="" disabled>Select Gender</option>
                    {genderOptions.map((gender) => (
                      <option key={gender} value={gender}>{gender}</option>
                    ))}
                  </select>
                  <label htmlFor="gender" className="absolute left-3 sm:left-4 -top-2.5 sm:-top-3.5 bg-white px-1 text-xs text-purple-600 font-semibold transition-all peer-focus:-top-2.5 sm:peer-focus:-top-3.5 peer-focus:text-purple-700 peer-placeholder-shown:top-2.5 sm:peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 pointer-events-none">Gender</label>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">5</span>
                <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Timeline & Delivery <span title='When do you want the campaign to run?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="date"
                  id="startDate"
                  name="timeline.startDate"
                  value={formData.timeline.startDate}
                  onChange={handleInputChange}
                  required
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 text-sm sm:text-base bg-white"
                />
                <input
                  type="date"
                  id="endDate"
                  name="timeline.endDate"
                  value={formData.timeline.endDate}
                  onChange={handleInputChange}
                  required
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 text-sm sm:text-base bg-white"
                />
              </div>
            </div>
          </div>
          {/* 6. Budget & Compensation */}
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm sm:text-lg">6</span>
              <span className="font-semibold text-sm sm:text-lg text-purple-700 flex items-center gap-1">Budget & Compensation <span title='What is your budget and compensation structure?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="relative">
                <input
                  type="number"
                  id="budgetMin"
                  name="budget.min"
                  value={formData.budget.min}
                  onChange={handleInputChange}
                  required
                  min="0"
                  placeholder="Min Budget"
                  className="peer block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500 text-sm sm:text-base bg-white"
                />
                <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-orange-400 pointer-events-none text-sm sm:text-base">₹</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  id="budgetMax"
                  name="budget.max"
                  value={formData.budget.max}
                  onChange={handleInputChange}
                  required
                  min="0"
                  placeholder="Max Budget"
                  className="peer block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2.5 sm:py-3 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500 text-sm sm:text-base bg-white"
                />
                <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-orange-400 pointer-events-none text-sm sm:text-base">₹</span>
              </div>
            </div>
          </div>
          {/* 7. Private Event (collapsible) */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 sm:p-6 rounded-lg sm:rounded-xl border border-purple-100 mt-3 sm:mt-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
                <span className="font-semibold text-sm sm:text-base text-purple-700">Private Event</span>
              </div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isPrivateEvent}
                  onChange={(e) => setFormData(prev => ({ ...prev, isPrivateEvent: e.target.checked }))}
                  className="accent-purple-600 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-gray-300 focus:ring-purple-500"
                />
                <span className="text-xs sm:text-sm font-medium text-gray-700">This is a private event</span>
              </label>
            </div>
            {formData.isPrivateEvent && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-3 sm:mt-4">
                <input
                  type="text"
                  id="eventName"
                  name="eventDetails.eventName"
                  value={formData.eventDetails.eventName}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  placeholder="Event Name *"
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                />
                <select
                  id="eventType"
                  name="eventDetails.eventType"
                  value={formData.eventDetails.eventType}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                >
                  <option value="">Select Event Type *</option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDetails.eventDate"
                  value={formData.eventDetails.eventDate}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                />
                <input
                  type="text"
                  id="eventLocation"
                  name="eventDetails.eventLocation"
                  value={formData.eventDetails.eventLocation}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  placeholder="Event Location *"
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                />
                <input
                  type="number"
                  id="expectedAttendance"
                  name="eventDetails.expectedAttendance"
                  value={formData.eventDetails.expectedAttendance}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  min="1"
                  placeholder="Expected Attendance *"
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                />
                <textarea
                  id="eventDescription"
                  name="eventDetails.eventDescription"
                  rows={2}
                  value={formData.eventDetails.eventDescription}
                  onChange={handleInputChange}
                  required={formData.isPrivateEvent}
                  placeholder="Event Description *"
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                ></textarea>
                <textarea
                  id="specialRequirements"
                  name="eventDetails.specialRequirements"
                  rows={2}
                  value={formData.eventDetails.specialRequirements}
                  onChange={handleInputChange}
                  placeholder="Special Requirements (optional)"
                  className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-white"
                ></textarea>
              </div>
            )}
          </div>
          {/* 8. Additional Notes */}
          <div>
            <label htmlFor="additionalNotes" className="block text-xs sm:text-sm font-semibold text-purple-700 mb-2 flex items-center gap-1">Additional Notes <span title='Any other details or requests?'><Info className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" /></span></label>
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              rows={3}
              value={formData.additionalNotes}
              onChange={handleInputChange}
              placeholder="Add any other relevant details, specific questions for the creator, or special requests."
              className="block w-full border border-gray-300 rounded-lg sm:rounded-xl shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-500 text-sm sm:text-base bg-gray-50"
            ></textarea>
          </div>
          {/* Error/Success */}
          {error && <p className="text-red-500 text-xs sm:text-sm text-center font-medium mt-3 sm:mt-4">{error}</p>}
          {success && <p className="text-green-600 text-xs sm:text-sm text-center font-medium mt-3 sm:mt-4">{success}</p>}
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-purple-100 mt-6 sm:mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors font-semibold shadow-sm text-sm sm:text-base"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-700 hover:to-pink-600 transition-all font-bold shadow-lg flex items-center justify-center gap-2 text-sm sm:text-lg active:scale-95 ${
                loading ? 'opacity-60 cursor-not-allowed' : ''
              }`}
              disabled={loading}
            >
              {loading ? (
                <LoadingSpinner size="small" color="white" />
              ) : (
                <Send className="w-4 h-4 sm:w-6 sm:h-6 animate-pulse" />
              )}
              {loading ? 'Sending Request...' : 'Send Custom Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 