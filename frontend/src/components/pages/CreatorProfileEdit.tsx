"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayout } from "../layout/DashboardLayout";
import { 
  Upload, 
  Save, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Globe, 
  MapPin, 
  X, 
  Plus, 
  Trash2, 
  Loader2,
  DollarSign,
  Clock,
  CheckCircle,
  Image as ImageIcon,
  Video,
  Star
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { API_BASE_URL } from '../../config/urls';
import { getLanguages, getCategories, getTargetAudienceGenders, getTargetAudienceAgeRanges, getSocialMediaPreferences, getAvailableTags } from '../../services/api';
import { useRouter } from 'next/navigation';

interface CreatorProfile {
  personalInfo: {
    firstName?: string;
    lastName?: string;
    username?: string;
    location?: {
      city?: string;
      state?: string;
      country?: string;
    };
    languages?: { language: string; level: string }[];
    profileImage?: string;
    yearsOfExperience?: number;
  };
  professionalInfo: {
    title?: string;
    category?: string;
    subcategory?: string;
    yearsExperience?: number;
    skills?: string[];
    eventAvailability?: {
      available?: boolean;
      eventTypes?: string[];
      pricing?: string;
      requirements?: string;
      travelWillingness?: boolean;
      preferredLocations?: string[];
    };
    targetAudienceGender?: string;
    targetAudienceAgeRange?: string;
    socialMediaPreference?: string;
    contentType?: string[];
    tags?: string[];
  };
  descriptionFaq: {
    briefDescription?: string;
    longDescription?: string;
    faqs?: Array<{
      question: string;
      answer: string;
    }>;
  };
  socialMedia: {
    instagram?: string;
    youtube?: string;
    subscribers?: number;
    twitter?: string;
    facebook?: string;
    linkedin?: string;
    website?: string;
    primaryPlatform?: string;
  };
  pricing: {
    basic?: {
      price?: number;
      deliveryTime?: string;
      revisions?: number;
      description?: string;
      deliverables?: string[];
    };
    standard?: {
      price?: number;
      deliveryTime?: string;
      revisions?: number;
      description?: string;
      deliverables?: string[];
    };
    premium?: {
      price?: number;
      deliveryTime?: string;
      revisions?: number;
      description?: string;
      deliverables?: string[];
    };
  };
  galleryPortfolio: {
    images?: string[];
    videos?: string[];
    featured?: string[];
  };
}

export const CreatorProfileEdit = () => {
  const { user, token } = useAuth();
  const [profile, setProfile] = useState<CreatorProfile>({
    personalInfo: {},
    professionalInfo: {},
    descriptionFaq: {},
    socialMedia: {},
    pricing: {},
    galleryPortfolio: {}
  });
  const [activeTab, setActiveTab] = useState<string>("personal");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedPricingPackage, setSelectedPricingPackage] = useState<string>("basic");
  const [newFeatures, setNewFeatures] = useState<{[key: string]: string}>({
    basic: "",
    standard: "",
    premium: ""
  });
  // Add state for availableLanguages
  const [availableLanguages, setAvailableLanguages] = useState<{ name: string; code: string; levels: string[] }[]>([]);
  // Add state for availableCategories
  const [availableCategories, setAvailableCategories] = useState<{ name: string; subcategories: { name: string }[] }[]>([]);
  // Add state for availableGenders
  const [availableGenders, setAvailableGenders] = useState<{ name: string; code: string }[]>([]);
  // Add state for availableAgeRanges
  const [availableAgeRanges, setAvailableAgeRanges] = useState<{ name: string; code: string }[]>([]);
  // Add state for availableSocialMediaPreferences
  const [availableSocialMediaPreferences, setAvailableSocialMediaPreferences] = useState<{ name: string; code: string }[]>([]);
  // Add state for availableFeatures
  const [availableFeatures, setAvailableFeatures] = useState<{ feature: string; count: number }[]>([]);
  const [galleryUploading, setGalleryUploading] = useState(false);

  const router = useRouter();

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user || !token) return;
      
      try {
        const response = await axios.get(`${API_BASE_URL}/creators/me`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (response.data?.data) {


          if (response.data.data.pricing) {


          }
          setProfile(response.data.data);
        }
      } catch (error) {

        if (axios.isAxiosError(error) && error.response?.status === 403) {
          toast.error("Please log in to access your profile");
        } else if (axios.isAxiosError(error) && error.response?.status === 404) {
          // If profile doesn't exist, create one
          try {
            const createResponse = await axios.post(`${API_BASE_URL}/creators`, {}, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            if (createResponse.data?.data) {
              setProfile(createResponse.data.data);
            }
          } catch (createError) {

            toast.error("Failed to create profile");
          }
        } else {
          toast.error("Failed to load profile data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, token]);

  // Fetch languages on mount
  useEffect(() => {
    const fetchLanguages = async () => {
      const langs = await getLanguages();
      setAvailableLanguages(langs);
    };
    fetchLanguages();
  }, []);

  // Fetch available features
  useEffect(() => {
    const fetchFeatures = async () => {
      const features = await getAvailableTags();
      setAvailableFeatures(features);
    };
    fetchFeatures();
  }, []);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      const cats = await getCategories();
      setAvailableCategories(cats);
    };
    fetchCategories();
  }, []);

  // Fetch genders on mount
  useEffect(() => {
    const fetchGenders = async () => {
      const genders = await getTargetAudienceGenders();
      setAvailableGenders(genders);
    };
    fetchGenders();
  }, []);

  // Fetch age ranges on mount
  useEffect(() => {
    const fetchAgeRanges = async () => {
      const ageRanges = await getTargetAudienceAgeRanges();
      setAvailableAgeRanges(ageRanges);
    };
    fetchAgeRanges();
  }, []);

  // Fetch social media preferences on mount
  useEffect(() => {
    const fetchSocialMediaPreferencesList = async () => {
      const prefs = await getSocialMediaPreferences();
      setAvailableSocialMediaPreferences(prefs);
    };
    fetchSocialMediaPreferencesList();
  }, []);

  // Handle input changes
  const handleInputChange = (section: keyof CreatorProfile, field: string, value: any) => {
    setProfile(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Handle nested input changes
  const handleNestedInputChange = (section: keyof CreatorProfile, nestedSection: string, field: string, value: any) => {
    setProfile(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [nestedSection]: {
          ...(prev[section] as Record<string, any>)[nestedSection],
          [field]: value
        }
      }
    }));
  };

  // Handle array input changes (for skills, languages, etc.)
  const handleArrayInputChange = (section: keyof CreatorProfile, field: string, value: string) => {
    const array = value.split(',').map(item => item.trim()).filter(Boolean);
    handleInputChange(section, field, array);
  };

  // Handle nested array input changes
  const handleNestedArrayInputChange = (section: keyof CreatorProfile, nestedSection: string, field: string, value: string) => {
    const array = value.split(',').map(item => item.trim()).filter(Boolean);
    handleNestedInputChange(section, nestedSection, field, array);
  };

  // Handle adding features to pricing packages
  const handleAddFeature = (tier: string) => {
    const featureText = newFeatures[tier]?.trim();
    if (featureText) {
      const currentFeatures = (profile.pricing?.[tier as keyof typeof profile.pricing] as any)?.features || [];
      const updatedFeatures = [...currentFeatures, featureText];
      handleNestedInputChange('pricing', tier, 'features', updatedFeatures);
      setNewFeatures(prev => ({ ...prev, [tier]: "" }));
    }
  };

  // Handle updating new feature input for specific package
  const handleNewFeatureChange = (tier: string, value: string) => {
    setNewFeatures(prev => ({ ...prev, [tier]: value }));
  };

  // Handle adding feature from available features list
  const handleAddAvailableFeature = (tier: string, feature: string) => {
    const currentFeatures = (profile.pricing?.[tier as keyof typeof profile.pricing] as any)?.features || [];
    if (!currentFeatures.includes(feature)) {
      const updatedFeatures = [...currentFeatures, feature];
      handleNestedInputChange('pricing', tier, 'features', updatedFeatures);
    }
  };

  // Handle removing features from pricing packages
  const handleRemoveFeature = (tier: string, featureIndex: number) => {
    const currentFeatures = (profile.pricing?.[tier as keyof typeof profile.pricing] as any)?.features || [];
    const updatedFeatures = currentFeatures.filter((_: any, index: number) => index !== featureIndex);
    handleNestedInputChange('pricing', tier, 'features', updatedFeatures);
  };

  // Handle file upload
  const handleFileUpload = async (file: File, type: 'profile' | 'gallery'): Promise<string> => {
    if (!token) {
      throw new Error('No authentication token available');
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API_BASE_URL}/upload/single`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.data.success) {
        throw new Error(response.data.message || 'Upload failed');
      }

      // Return the Cloudinary URL directly
      return response.data.data.fileUrl;
    } catch (error) {

      if (axios.isAxiosError(error) && error.response?.status === 403) {
        toast.error("Please log in to upload files");
      } else {
        toast.error("Failed to upload file");
      }
      throw error;
    }
  };

  // Handle profile image upload
  const handleProfileImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('imageType', 'profileImage');

    try {
      const response = await axios.post(`${API_BASE_URL}/upload/single`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        // Use the Cloudinary URL directly from the response
        const imageUrl = response.data.data.fileUrl;
        setProfile(prev => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            profileImage: imageUrl
          }
        }));
        toast.success('Profile image updated successfully');
      } else {
        toast.error('Failed to upload profile image');
      }
    } catch (error) {

      toast.error('Failed to upload profile image');
    }
  };

  // Handle gallery upload
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'images' | 'videos' | 'featured') => {
    const files = e.target.files;
    if (!files?.length) return;

    setGalleryUploading(true);
    try {
      const uploadPromises = Array.from(files).map(file => handleFileUpload(file, 'gallery'));
      const urls = await Promise.all(uploadPromises);
      const currentUrls = profile.galleryPortfolio[type] || [];
      handleInputChange('galleryPortfolio', type, [...currentUrls, ...urls]);
      toast.success(`${type} uploaded successfully`);
    } catch (error) {

      toast.error(`Failed to upload ${type}`);
    } finally {
      setGalleryUploading(false);
    }
  };

  // Handle FAQ changes
  const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
    setProfile(prev => ({
      ...prev,
      descriptionFaq: {
        ...prev.descriptionFaq,
        faqs: prev.descriptionFaq.faqs?.map((faq, i) => 
          i === index ? { ...faq, [field]: value } : faq
        ) || []
      }
    }));
  };

  const addFaq = () => {
    setProfile(prev => ({
      ...prev,
      descriptionFaq: {
        ...prev.descriptionFaq,
        faqs: [...(prev.descriptionFaq.faqs || []), { question: '', answer: '' }]
      }
    }));
  };

  const removeFaq = (index: number) => {
    setProfile(prev => ({
      ...prev,
      descriptionFaq: {
        ...prev.descriptionFaq,
        faqs: prev.descriptionFaq.faqs?.filter((_, i) => i !== index) || []
      }
    }));
  };

  // Save profile
  const handleSave = async () => {
    if (!user || !token) {
      toast.error("You must be logged in to save your profile");
      return;
    }

    setSaving(true);
    try {
      // Ensure images are objects with a url property
      const fixedProfile = {
        ...profile,
        galleryPortfolio: {
          ...profile.galleryPortfolio,
          images: (profile.galleryPortfolio.images || []).map(img =>
            typeof img === 'string'
              ? { url: img, title: '', description: '', tags: [], order: 0 }
              : img
          ),
          // Optionally, do the same for videos/featured if needed
        }
      };
      const response = await axios.put(`${API_BASE_URL}/creators/me`, fixedProfile, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.data?.data) {
        setProfile(response.data.data);
        toast.success("Profile updated successfully");
      }
    } catch (error) {

      if (axios.isAxiosError(error) && error.response?.status === 403) {
        toast.error("Please log in to save your profile");
      } else {
        toast.error("Failed to update profile");
      }
    } finally {
      setSaving(false);
    }
  };

  // TODO: Replace static content type options with dynamic fetch from backend when endpoint is available
  const contentTypeOptions = [
    'Reels', 'Posts', 'Shorts', 'Stories', 'Live', 'Blog', 'Podcast', 'Video', 'Photo', 'Article', 'Other'
  ];

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Edit Your Creator Profile
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">Update your profile information</p>
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-2.5 px-4 sm:px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm sm:text-base">Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span className="text-sm sm:text-base">Save Changes</span>
                </>
              )}
            </button>
          </div>

          {/* Tabs */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 mb-6 sm:mb-8">
            <div className="flex overflow-x-auto scrollbar-hide p-1 gap-1">
              {[
                { id: "personal", label: "Personal", icon: "👤" },
                { id: "professional", label: "Professional", icon: "💼" },
                { id: "description", label: "Description", icon: "📝" },
                { id: "social", label: "Social", icon: "📱" },
                { id: "pricing", label: "Pricing", icon: "💰" },
                { id: "gallery", label: "Gallery", icon: "🖼️" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-sm">{tab.icon}</span>
                  <span className="text-xs">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
            <div className="p-2 sm:p-6 lg:p-8">
              {/* Personal Info Tab */}
              {activeTab === "personal" && (
                <div className="space-y-2 sm:space-y-6">
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">Personal Information</h2>
                  {/* Profile Image */}
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 p-2 sm:p-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100">
                    <div className="relative">
                      <label className="w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center bg-white hover:bg-gray-50 rounded-full cursor-pointer overflow-hidden shadow-lg border-2 border-purple-200 transition-all duration-200 hover:shadow-xl">
                        {profile.personalInfo?.profileImage ? (
                          <img
                            src={profile.personalInfo.profileImage}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                          />
                        ) : (
                          <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
                        )}
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={handleProfileImageUpload}
                        />
                      </label>
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="font-semibold text-gray-900">Profile Picture</h3>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1">Recommended: 400x400px</p>
                      <p className="text-xs text-purple-600 mt-1">Tap to upload</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6">
                    <div className="space-y-1 sm:space-y-2">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-700">First Name <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Your first name"
                        value={profile.personalInfo?.firstName || ''}
                        onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Last Name <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Your last name"
                        value={profile.personalInfo?.lastName || ''}
                        onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Username</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-100 cursor-not-allowed"
                        placeholder="@username"
                        value={profile.personalInfo?.username || ''}
                        onChange={(e) => handleInputChange('personalInfo', 'username', e.target.value)}
                        disabled
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">State/Province</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Your state or province"
                        value={profile.personalInfo?.location?.state || ''}
                        onChange={(e) => handleNestedInputChange('personalInfo', 'location', 'state', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Country</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Your country"
                        value={profile.personalInfo?.location?.country || ''}
                        onChange={(e) => handleNestedInputChange('personalInfo', 'location', 'country', e.target.value)}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Languages</label>
                      <div className="space-y-3">
                      {(Array.isArray(profile.personalInfo?.languages) && profile.personalInfo.languages.length > 0) ? (
                        profile.personalInfo.languages.map((lang, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row gap-2 p-3 bg-gray-50 rounded-xl">
                            <select
                                className="flex-1 p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                              value={lang.language}
                              onChange={(e) => {
                                const newLangs = Array.isArray(profile.personalInfo.languages) ? [...profile.personalInfo.languages] : [];
                                newLangs[idx] = { ...newLangs[idx], language: e.target.value };
                                handleInputChange('personalInfo', 'languages', newLangs);
                              }}
                            >
                              <option value="">Select Language</option>
                              {availableLanguages.map((l) => (
                                <option key={l.code} value={l.code}>{l.name}</option>
                              ))}
                            </select>
                            <select
                                className="flex-1 p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                              value={lang.level}
                              onChange={(e) => {
                                const newLangs = Array.isArray(profile.personalInfo.languages) ? [...profile.personalInfo.languages] : [];
                                newLangs[idx] = { ...newLangs[idx], level: e.target.value };
                                handleInputChange('personalInfo', 'languages', newLangs);
                              }}
                            >
                              <option value="">Proficiency Level</option>
                              {(availableLanguages.find(l => l.code === lang.language)?.levels || ["Beginner", "Intermediate", "Fluent"]).map(level => (
                                <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
                              ))}
                            </select>
                            <button
                              type="button"
                                className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
                              onClick={() => {
                                const newLangs = Array.isArray(profile.personalInfo.languages) ? [...profile.personalInfo.languages] : [];
                                newLangs.splice(idx, 1);
                                handleInputChange('personalInfo', 'languages', newLangs);
                              }}
                            >
                                <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      ) : (
                          <div className="text-gray-400 text-center py-4">No languages specified</div>
                      )}
                      <button
                        type="button"
                          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 rounded-xl hover:from-purple-200 hover:to-indigo-200 transition-all duration-200 font-medium"
                        onClick={() => {
                          const newLangs = Array.isArray(profile.personalInfo.languages) ? [...profile.personalInfo.languages] : [];
                          newLangs.push({ language: '', level: '' });
                          handleInputChange('personalInfo', 'languages', newLangs);
                        }}
                      >
                        + Add Language
                      </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Professional Info Tab */}
              {activeTab === "professional" && (
                <div className="space-y-2 sm:space-y-6">
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">Professional Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6">
                    <div className="space-y-1 sm:space-y-2">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-700">Professional Title</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="e.g., Fashion Influencer"
                        value={profile.professionalInfo?.title || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'title', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Category</label>
                      <select
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        value={profile.professionalInfo?.category || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'category', e.target.value)}
                        required
                      >
                        <option value="">Select a category</option>
                        {availableCategories.map((cat) => (
                          <option key={cat.name} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Subcategory</label>
                      <select
                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm disabled:opacity-50"
                        value={profile.professionalInfo?.subcategory || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'subcategory', e.target.value)}
                        required
                        disabled={!profile.professionalInfo?.category}
                      >
                        <option value="">Select a subcategory</option>
                        {availableCategories
                          .find(cat => cat.name === profile.professionalInfo?.category)?.subcategories
                          .map((sub) => (
                            <option key={sub.name} value={sub.name}>{sub.name}</option>
                          ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Target Audience Gender</label>
                      <select
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        value={profile.professionalInfo?.targetAudienceGender || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'targetAudienceGender', e.target.value)}
                        required
                      >
                        <option value="">Select gender</option>
                        {availableGenders.map((g) => (
                          <option key={g.code} value={g.code}>{g.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Target Audience Age Range</label>
                      <select
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        value={profile.professionalInfo?.targetAudienceAgeRange || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'targetAudienceAgeRange', e.target.value)}
                        required
                      >
                        <option value="">Select an age range</option>
                        {availableAgeRanges.map((age) => (
                          <option key={age.code} value={age.code}>{age.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Social Media Preference</label>
                      <select
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        value={profile.professionalInfo?.socialMediaPreference || ''}
                        onChange={(e) => handleInputChange('professionalInfo', 'socialMediaPreference', e.target.value)}
                        required
                      >
                        <option value="">Select Social Media</option>
                        {availableSocialMediaPreferences.map((p) => (
                          <option key={p.code} value={p.code}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2 space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Tags</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="Add tags (comma separated)"
                        value={profile.professionalInfo?.tags?.join(', ') || ''}
                        onChange={(e) => handleArrayInputChange('professionalInfo', 'tags', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Event Availability Section */}
                  <div className="mt-4 sm:mt-8 p-2 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-6">Event Availability</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6">
                      <div className="space-y-1 sm:space-y-2">
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700">Available for Events</label>
                        <select
                          className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                          value={profile.professionalInfo?.eventAvailability?.available ? 'yes' : 'no'}
                          onChange={(e) => handleNestedInputChange('professionalInfo', 'eventAvailability', 'available', e.target.value === 'yes')}
                        >
                          <option value="yes">Yes</option>
                          <option value="no">No</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Event Types</label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                          placeholder="e.g., Fashion Shows, Brand Launches"
                          value={profile.professionalInfo?.eventAvailability?.eventTypes?.join(', ') || ''}
                          onChange={(e) => handleNestedArrayInputChange('professionalInfo', 'eventAvailability', 'eventTypes', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Pricing</label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                          placeholder="Your event pricing"
                          value={profile.professionalInfo?.eventAvailability?.pricing || ''}
                          onChange={(e) => handleNestedInputChange('professionalInfo', 'eventAvailability', 'pricing', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Travel Willingness</label>
                        <select
                          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                          value={typeof profile.professionalInfo?.eventAvailability?.travelWillingness === 'string' 
                            ? profile.professionalInfo.eventAvailability.travelWillingness 
                            : 'local'}
                          onChange={(e) => handleNestedInputChange('professionalInfo', 'eventAvailability', 'travelWillingness', e.target.value)}
                        >
                          <option value="local">Local Only</option>
                          <option value="national">National</option>
                          <option value="international">International</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2 space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Preferred Locations</label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                          placeholder="Add preferred locations (comma separated)"
                          value={profile.professionalInfo?.eventAvailability?.preferredLocations?.join(', ') || ''}
                          onChange={(e) => handleNestedArrayInputChange('professionalInfo', 'eventAvailability', 'preferredLocations', e.target.value)}
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Requirements</label>
                        <textarea
                          className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white resize-none"
                          rows={3}
                          placeholder="List your event requirements"
                          value={profile.professionalInfo?.eventAvailability?.requirements || ''}
                          onChange={(e) => handleNestedInputChange('professionalInfo', 'eventAvailability', 'requirements', e.target.value)}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Description & FAQs Tab */}
              {activeTab === "description" && (
                <div className="space-y-2 sm:space-y-6">
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">Description & FAQs</h2>
                  <div className="space-y-2 sm:space-y-6">
                    <div className="space-y-1 sm:space-y-2">
                      <label className="block text-xs sm:text-sm font-semibold text-gray-700">Brief Description</label>
                      <input
                        type="text"
                        className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
                        placeholder="A short one-liner about your services"
                        value={profile.descriptionFaq?.briefDescription || ''}
                        onChange={(e) => handleInputChange('descriptionFaq', 'briefDescription', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Detailed Description</label>
                      <textarea
                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm resize-none"
                        rows={6}
                        placeholder="Describe your services and expertise"
                        value={profile.descriptionFaq?.longDescription || ''}
                        onChange={(e) => handleInputChange('descriptionFaq', 'longDescription', e.target.value)}
                      ></textarea>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">FAQs</label>
                      <div className="space-y-4">
                        {profile.descriptionFaq?.faqs?.map((faq, index) => (
                          <div key={index} className="p-2 sm:p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                            <div className="space-y-3">
                            <input
                              type="text"
                                className="w-full p-2 sm:p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white"
                              placeholder="Question"
                              value={faq.question}
                              onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                            />
                            <textarea
                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white resize-none"
                                rows={3}
                              placeholder="Answer"
                              value={faq.answer}
                              onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                            ></textarea>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                removeFaq(index);
                              }}
                                className="flex items-center gap-2 px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
                            >
                              <X className="w-4 h-4" />
                                <span className="text-sm font-medium">Remove</span>
                            </button>
                            </div>
                          </div>
                        ))}
                        <button
                          onClick={addFaq}
                          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 rounded-xl hover:from-purple-200 hover:to-indigo-200 transition-all duration-200 font-medium"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add FAQ</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Media Tab */}
              {activeTab === "social" && (
                <div className="space-y-2 sm:space-y-6">
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">Social Media</h2>
                  <div className="p-4 sm:p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mb-4">
                      <span className="text-2xl">📱</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Social Media</h3>
                    <p className="text-sm text-gray-600 mb-6">Link and manage your social media accounts</p>
                    <button
                      type="button"
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      onClick={() => router.push('/creator-setup/social-media')}
                    >
                      Manage Social Media Accounts
                    </button>
                  </div>
                </div>
              )}

              {/* Pricing Tab */}
              {activeTab === "pricing" && (
                <div className="space-y-4 sm:space-y-8">
                  <div className="text-center">
                    <h2 className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                      Pricing Packages
                    </h2>
                    <p className="text-gray-600">Set up your service packages with different tiers</p>
                  </div>
                  
                  {/* Mobile Package Selection Tabs */}
                  <div className="sm:hidden">
                    <div className="flex overflow-x-auto scrollbar-hide p-1 gap-1 bg-gray-100 rounded-xl">
                      {[
                        { id: "basic", name: "Basic", icon: "💎", color: "from-blue-500 to-cyan-500" },
                        { id: "standard", name: "Standard", icon: "⚡", color: "from-purple-500 to-indigo-500" },
                        { id: "premium", name: "Premium", icon: "🔥", color: "from-pink-500 to-rose-500" }
                      ].map((pkg) => (
                        <button
                          key={pkg.id}
                          onClick={() => setSelectedPricingPackage(pkg.id)}
                          className={`flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                            selectedPricingPackage === pkg.id
                              ? `bg-gradient-to-r ${pkg.color} text-white shadow-lg`
                              : "text-gray-600 hover:text-gray-900 hover:bg-white"
                          }`}
                        >
                          <span className="text-sm">{pkg.icon}</span>
                          <span className="text-xs">{pkg.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Mobile: Show only selected package */}
                  <div className="sm:hidden">
                    {[
                      { 
                        tier: "basic", 
                        name: "Basic", 
                        color: "from-blue-500 to-cyan-500",
                        bgColor: "from-blue-50 to-cyan-50",
                        borderColor: "border-blue-200",
                        icon: "💎",
                        description: "Perfect for getting started"
                      },
                      { 
                        tier: "standard", 
                        name: "Standard", 
                        color: "from-purple-500 to-indigo-500",
                        bgColor: "from-purple-50 to-indigo-50",
                        borderColor: "border-purple-200",
                        icon: "⚡",
                        description: "Most popular choice"
                      },
                      { 
                        tier: "premium", 
                        name: "Premium", 
                        color: "from-pink-500 to-rose-500",
                        bgColor: "from-pink-50 to-rose-50",
                        borderColor: "border-pink-200",
                        icon: "🔥",
                        description: "Full service experience"
                      }
                    ].filter(packageInfo => packageInfo.tier === selectedPricingPackage).map((packageInfo) => (
                      <div key={packageInfo.tier} className={`relative p-4 bg-gradient-to-br ${packageInfo.bgColor} rounded-xl border ${packageInfo.borderColor} shadow-lg transition-all duration-300`}>
                        {/* Package Header */}
                        <div className="text-center mb-4">
                          <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${packageInfo.color} rounded-full flex items-center justify-center text-lg shadow-lg`}>
                            {packageInfo.icon}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{packageInfo.name}</h3>
                          <p className="text-xs text-gray-600">{packageInfo.description}</p>
                        </div>

                        {/* Package Form */}
                        <div className="space-y-3">
                          {/* Price */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Price</label>
                          <div className="relative">
                              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-700 text-lg font-bold">&#8377;</span>
                            <input
                              type="number"
                                className="w-full p-3 pl-8 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm font-semibold"
                                placeholder="0"
                                value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.price || ''}
                                onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'price', Number(e.target.value))}
                            />
                          </div>
                        </div>

                          {/* Delivery Time */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Delivery Time</label>
                          <input
                            type="text"
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                            placeholder="e.g., 3-5 days"
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.deliveryTime || ''}
                              onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'deliveryTime', e.target.value)}
                          />
                        </div>

                          {/* Revisions */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Number of Revisions</label>
                          <input
                            type="number"
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                            placeholder="e.g., 2"
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.revisions || ''}
                              onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'revisions', Number(e.target.value))}
                          />
                        </div>

                          {/* Description */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Description</label>
                          <textarea
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm resize-none text-sm min-h-[60px]"
                              placeholder={`Describe what's included in the ${packageInfo.name.toLowerCase()} package`}
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.description || ''}
                              onChange={(e) => {
                                handleNestedInputChange('pricing', packageInfo.tier, 'description', e.target.value);
                                // Auto-resize textarea
                                e.target.style.height = 'auto';
                                e.target.style.height = Math.max(60, e.target.scrollHeight) + 'px';
                              }}
                              onInput={(e) => {
                                // Auto-resize on input
                                const target = e.target as HTMLTextAreaElement;
                                target.style.height = 'auto';
                                target.style.height = Math.max(60, target.scrollHeight) + 'px';
                              }}
                          ></textarea>
                        </div>

                          {/* Features */}
                          <div className="space-y-2">
                            <label className="block text-xs font-semibold text-gray-700">Features</label>
                            <div className="flex gap-2">
                          <input
                            type="text"
                                className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                                placeholder="Add a feature"
                                value={newFeatures[packageInfo.tier] || ""}
                                onChange={(e) => handleNewFeatureChange(packageInfo.tier, e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAddFeature(packageInfo.tier)}
                              />
                              <button
                                type="button"
                                onClick={() => handleAddFeature(packageInfo.tier)}
                                className="px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold"
                              >
                                Add
                              </button>
                        </div>
                            {/* Display Features */}
                            <div className="flex flex-wrap gap-2">
                              {(() => {
                                const features = (profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing] as any)?.features || [];

                                return features;
                              })().map((feature: any, index: number) => (
                                <div key={index} className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                                  <span>{feature}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveFeature(packageInfo.tier, index)}
                                    className="ml-1 text-purple-600 hover:text-purple-800"
                                  >
                                    ×
                                  </button>
                      </div>
                              ))}
                    </div>
                          </div>

                          {/* Available Features */}
                          {availableFeatures.length > 0 && (
                            <div className="space-y-2">
                              <label className="block text-xs font-semibold text-gray-700">Popular Features (click to add)</label>
                              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                                {availableFeatures.slice(0, 10).map((featureItem, index) => (
                                  <button
                                    key={index}
                                    type="button"
                                    onClick={() => handleAddAvailableFeature(packageInfo.tier, featureItem.feature)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-full text-xs transition-all duration-200 border border-gray-200 hover:border-purple-300"
                                  >
                                    {featureItem.feature}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop: Show all packages */}
                  <div className="hidden sm:grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                    {[
                      { 
                        tier: "basic", 
                        name: "Basic", 
                        color: "from-blue-500 to-cyan-500",
                        bgColor: "from-blue-50 to-cyan-50",
                        borderColor: "border-blue-200",
                        icon: "💎",
                        description: "Perfect for getting started"
                      },
                      { 
                        tier: "standard", 
                        name: "Standard", 
                        color: "from-purple-500 to-indigo-500",
                        bgColor: "from-purple-50 to-indigo-50",
                        borderColor: "border-purple-200",
                        icon: "⚡",
                        description: "Most popular choice"
                      },
                      { 
                        tier: "premium", 
                        name: "Premium", 
                        color: "from-pink-500 to-rose-500",
                        bgColor: "from-pink-50 to-rose-50",
                        borderColor: "border-pink-200",
                        icon: "🔥",
                        description: "Full service experience"
                      }
                    ].map((packageInfo) => (
                      <div key={packageInfo.tier} className={`relative p-2 sm:p-6 bg-gradient-to-br ${packageInfo.bgColor} rounded-xl border ${packageInfo.borderColor} shadow-lg hover:shadow-xl transition-all duration-300`}>
                        {/* Package Header */}
                        <div className="text-center mb-4">
                          <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${packageInfo.color} rounded-full flex items-center justify-center text-lg shadow-lg`}>
                            {packageInfo.icon}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{packageInfo.name}</h3>
                          <p className="text-xs text-gray-600">{packageInfo.description}</p>
                        </div>

                        {/* Package Form */}
                        <div className="space-y-3">
                          {/* Price */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Price</label>
                            <div className="relative">
                              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-700 text-lg font-bold">&#8377;</span>
                              <input
                                type="number"
                                className="w-full p-3 pl-8 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm font-semibold"
                                placeholder="0"
                                value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.price || ''}
                                onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'price', Number(e.target.value))}
                              />
                            </div>
                          </div>

                          {/* Delivery Time */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Delivery Time</label>
                            <input
                              type="text"
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                              placeholder="e.g., 3-5 days"
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.deliveryTime || ''}
                              onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'deliveryTime', e.target.value)}
                            />
                          </div>

                          {/* Revisions */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Number of Revisions</label>
                            <input
                              type="number"
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                              placeholder="e.g., 2"
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.revisions || ''}
                              onChange={(e) => handleNestedInputChange('pricing', packageInfo.tier, 'revisions', Number(e.target.value))}
                            />
                          </div>

                          {/* Description */}
                          <div className="space-y-1">
                            <label className="block text-xs font-semibold text-gray-700">Description</label>
                            <textarea
                              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm resize-none text-sm min-h-[60px]"
                              placeholder={`Describe what's included in the ${packageInfo.name.toLowerCase()} package`}
                              value={profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing]?.description || ''}
                              onChange={(e) => {
                                handleNestedInputChange('pricing', packageInfo.tier, 'description', e.target.value);
                                // Auto-resize textarea
                                e.target.style.height = 'auto';
                                e.target.style.height = Math.max(60, e.target.scrollHeight) + 'px';
                              }}
                              onInput={(e) => {
                                // Auto-resize on input
                                const target = e.target as HTMLTextAreaElement;
                                target.style.height = 'auto';
                                target.style.height = Math.max(60, target.scrollHeight) + 'px';
                              }}
                            ></textarea>
                          </div>

                          {/* Features */}
                          <div className="space-y-2">
                            <label className="block text-xs font-semibold text-gray-700">Features</label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm text-sm"
                                placeholder="Add a feature"
                                value={newFeatures[packageInfo.tier] || ""}
                                onChange={(e) => handleNewFeatureChange(packageInfo.tier, e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAddFeature(packageInfo.tier)}
                              />
                              <button
                                type="button"
                                onClick={() => handleAddFeature(packageInfo.tier)}
                                className="px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold"
                              >
                                Add
                              </button>
                            </div>
                            {/* Display Features */}
                            <div className="flex flex-wrap gap-2">
                              {(() => {
                                const features = (profile.pricing?.[packageInfo.tier as keyof typeof profile.pricing] as any)?.features || [];

                                return features;
                              })().map((feature: any, index: number) => (
                                <div key={index} className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                                  <span>{feature}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveFeature(packageInfo.tier, index)}
                                    className="ml-1 text-purple-600 hover:text-purple-800"
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Available Features */}
                          {availableFeatures.length > 0 && (
                            <div className="space-y-2">
                              <label className="block text-xs font-semibold text-gray-700">Popular Features (click to add)</label>
                              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                                {availableFeatures.slice(0, 10).map((featureItem, index) => (
                                  <button
                                    key={index}
                                    type="button"
                                    onClick={() => handleAddAvailableFeature(packageInfo.tier, featureItem.feature)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-full text-xs transition-all duration-200 border border-gray-200 hover:border-purple-300"
                                  >
                                    {featureItem.feature}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Tips */}
                  <div className="mt-4 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        💡
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Pricing Tips</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Research competitor pricing in your niche</li>
                          <li>• Consider your experience level and portfolio quality</li>
                          <li>• Offer clear value propositions for each tier</li>
                          <li>• Be transparent about what's included in each package</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Gallery & Portfolio Tab */}
              {activeTab === "gallery" && (
                <div className="space-y-2 sm:space-y-6">
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">Gallery & Portfolio</h2>
                  {galleryUploading && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                      <div className="bg-white rounded-xl p-6 flex items-center gap-3">
                        <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
                        <span className="text-gray-700">Uploading...</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Images Section */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Portfolio Images</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                      {profile.galleryPortfolio.images?.map((image, index) => {
                        let imageUrl = "";
                        if (typeof image === "string") {
                          imageUrl = image;
                        } else if (Array.isArray(image)) {
                          imageUrl = (image as string[]).join("");
                        } else if (image && typeof image === "object" && "url" in image && typeof (image as any).url === "string") {
                          imageUrl = (image as { url: string }).url;
                        } else if (image && typeof (image as any)[0] === "string") {
                          imageUrl = Object.values(image).filter(v => typeof v === "string").join("");
                        }
                        return (
                          <div key={index} className="relative group">
                            <img
                              src={imageUrl}
                              alt={`Image ${index + 1}`}
                              className="w-full h-24 sm:h-32 object-cover rounded-xl shadow-sm"
                            />
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                const newImages = profile.galleryPortfolio.images?.filter((_, i) => i !== index);
                                handleInputChange('galleryPortfolio', 'images', newImages);
                              }}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                      <label className="aspect-square flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 rounded-xl cursor-pointer transition-all duration-200 border-2 border-dashed border-gray-300 hover:border-purple-400">
                        <ImageIcon className="w-6 h-6 text-gray-500 mb-1" />
                        <span className="text-xs text-gray-600 text-center px-2">Upload Image</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleGalleryUpload(e, 'images')} />
                      </label>
                    </div>
                  </div>

                  {/* Videos Section
                  <div className="space-y-4">
                    <h3 className="text-md font-medium">Videos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {profile.galleryPortfolio.videos?.map((video, index) => (
                        <div key={index} className="relative">
                          <video
                            src={video}
                            className="w-full h-32 object-cover rounded-lg"
                            controls
                            title={`Video ${index + 1}`}
                          ></video>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              const newVideos = profile.galleryPortfolio.videos?.filter((_, i) => i !== index);
                              handleInputChange('galleryPortfolio', 'videos', newVideos);
                            }}
                            className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <label className="aspect-square flex flex-col items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer">
                        <Video className="w-6 h-6 text-gray-500" />
                        <span className="text-xs text-gray-500 mt-1">Upload Video</span>
                        <input type="file" accept="video/*" className="hidden" onChange={(e) => handleGalleryUpload(e, 'videos')} />
                      </label>
                    </div>
                  </div> */}

                  {/* Portfolio Management */}
                  <div className="mt-4 sm:mt-8 p-2 sm:p-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🖼️</span>
                  </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Portfolio Management</h3>
                      <p className="text-sm text-gray-600 mb-6">Create and manage your professional portfolio</p>
                    <button
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      onClick={() => router.push('/creator-setup/gallery-portfolio')}
                    >
                        Manage Portfolio
                    </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};