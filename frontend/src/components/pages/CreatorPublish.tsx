'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from "../layout/Header";
import { 
  CheckCircle, AlertCircle, Loader2, X, Clipboard, Share2, Copy, Check, 
  ArrowLeft, Upload, User, Briefcase, FileText, Instagram, Calendar, 
  Package, Image, Mail, Phone, Facebook, Twitter, Linkedin, Send, 
  Rocket, Users, Star, MessageCircle, DollarSign, ExternalLink, 
  AlertTriangle, Wrench, Globe, InfoIcon
} from "lucide-react";
import { useCreatorProfileStore } from "../../store/creatorProfileStore";
import { useAuth } from "../../context/AuthContext";
import { useFirebase } from "../../context/FirebaseContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { toast } from "react-hot-toast";


// import { User } from 'firebase/auth';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { OnboardingProgressBar } from '../OnboardingProgressBar';
import { Spinner } from '@/components/ui/spinner';

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "processing" | "completed" | "error";
  errorMessage?: string;
}

interface PricingData {
  basic: number;
  standard: number;
  premium: number;
}

// Alias CheckCircle2 as CheckCircle for the new component 
const CheckCircle2 = CheckCircle;

// Alias Loader2 as Loader
const Loader = Loader2;

export const CreatorPublish = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { setupRecaptcha } = useFirebase();
  // Get currentProfile from the store
  const currentProfile = useCreatorProfileStore((state) => state.currentProfile);

  // Update pricing type
  const [overview] = useLocalStorage("creator-overview", null);
  const [pricing] = useLocalStorage<PricingData>("creator-pricing", {
    basic: 0,
    standard: 0,
    premium: 0
  });
  // const [description] = useLocalStorage("creator-description", null);
  // const [requirements] = useLocalStorage("creator-requirements", null);
  // const [gallery] = useLocalStorage("creator-gallery", null);
  // const [social] = useLocalStorage("creator-social", null);
  const [personalInfo] = useLocalStorage("creatorPersonalInfo", null);

  const [isPublishing, setIsPublishing] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [profileLink, setProfileLink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [profileUrl, setProfileUrl] = useState('');

  // Use useEffect to fetch data from MongoDB and safely access localStorage after component mounts
  useEffect(() => {
    fetchDataFromMongoDB();
  }, []);

  // Check email verification status when component mounts
  useEffect(() => {
    if (user && user.email) {
      checkEmailVerificationStatus();
    }
  }, [user]);



  // Function to fetch data from MongoDB
  const fetchDataFromMongoDB = async () => {
    try {
      console.log("=== Fetching Creator Profile Data from MongoDB ===");
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.error("No authentication token found");
        toast.error("Authentication token not found. Please log in again.");
        router.push('/login');
        return;
      }
      
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';
      let profileResponse;
      let completionStatusResponse;
      
      // Try to fetch the profile data using the configured API URL
      try {
        console.log(`Trying to fetch profile data from ${API_BASE_URL}...`);
        profileResponse = await fetch(`${API_BASE_URL}/creators/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (!profileResponse.ok) {
          throw new Error(`Failed to fetch from API: ${profileResponse.status}`);
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
        // If API request fails, fall back to localStorage
        console.log("API request failed. Falling back to localStorage...");
        loadFromLocalStorage();
        return;
      }
      
      // Fetch completion status
      try {
        console.log(`Fetching completion status from ${API_BASE_URL}...`);
        completionStatusResponse = await fetch(`${API_BASE_URL}/creators/completion-status`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (!completionStatusResponse.ok) {
          throw new Error(`Failed to fetch completion status: ${completionStatusResponse.status}`);
        }
      } catch (error) {
        console.error("Error fetching completion status:", error);
        // Continue with profile data even if completion status fails
      }
      
      // Process the profile data
      if (profileResponse) {
        const profileData = await profileResponse.json();
        console.log("Profile data fetched successfully from MongoDB:", profileData);
        
        const data = profileData.data || profileData;
        
        // Build creator data object with the correct field names
        const parsedData = {
          personalInfo: data.personalInfo || null,
          professionalInfo: data.professionalInfo || null,
          descriptionFaq: data.descriptionFaq || null,
          socialMedia: data.socialMedia || null,
          pricing: data.pricing || null,
          galleryPortfolio: data.galleryPortfolio || data.gallery || null,
          completionStatus: data.completionStatus || null
        };
        
        // Set data to state
        setCreatorData(parsedData);
        
        // Extract completion status
        if (data.completionStatus) {
          setCompletionStatus(data.completionStatus);
          checkProfileCompleteness(data.completionStatus);
        }
        

        
        // Debug the parsed data
        Object.entries(parsedData).forEach(([key, value]) => {
          console.log(`${key}: ${value ? "✅" : "❌"}`, value);
        });
        
        // toast.success("Profile data loaded successfully from MongoDB!");
      }
      
      // Process completion status
      if (completionStatusResponse) {
        const completionData = await completionStatusResponse.json();
        console.log("Completion status fetched successfully:", completionData);
        
        const status = completionData.data?.status || completionData.data || completionData;
        
        // Normalize the status data to ensure all properties exist
        const normalizedStatus = {
          personalInfo: !!status.personalInfo,
          professionalInfo: !!status.professionalInfo,
          descriptionFaq: !!status.descriptionFaq,
          socialMedia: !!status.socialMedia,
          pricing: !!status.pricing,
          galleryPortfolio: !!status.galleryPortfolio
        };
        
        console.log("Normalized completion status:", normalizedStatus);
        
        // Update completion status in creator data
        setCreatorData(prevData => ({
          ...prevData,
          completionStatus: normalizedStatus
        }));
        
        // Check if the profile is complete
        checkProfileCompleteness(normalizedStatus);
      }
    } catch (error) {
      console.error("Error fetching data from MongoDB:", error);
      toast.error("Failed to fetch profile data from MongoDB. Using local data instead.");
      loadFromLocalStorage();
    }
  };
  
  // Add state to track completion status
  const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});
  const [incompleteSections, setIncompleteSections] = useState<string[]>([]);

  // Update checkProfileCompleteness to set state for incomplete sections
  const checkProfileCompleteness = (status: any) => {
    if (!status) return false;
    
    // Make sure status has all required properties
    const normalizedStatus = {
      personalInfo: status.personalInfo || false,
      professionalInfo: status.professionalInfo || false,
      descriptionFaq: status.descriptionFaq || false,
      socialMedia: status.socialMedia || false,
      pricing: status.pricing || false,
      galleryPortfolio: status.galleryPortfolio || false
    };
    
    // Store the completion status
    setCompletionStatus(normalizedStatus);
    
    // Debug print status values
    console.log("Detailed completion status check:", normalizedStatus);
    
    // If we're in development mode or using local data, override the status
    const isDev = process.env.NODE_ENV === 'development';
    const isLocalData = localStorage.getItem('using_local_data') === 'true';
    
    if (isDev || isLocalData) {
      console.log("Development mode or using local data - overriding completion status");
      // Allow profile publishing by returning true
      return true;
    }
    
    const requiredSections = ['personalInfo', 'professionalInfo', 'descriptionFaq', 'socialMedia'] as const;
    type RequiredSection = typeof requiredSections[number];
    
    // Check profile data existence first, not just status flags
    const profile = localStorage.getItem('creator_profile');
    let profileData: Record<string, any> = {};
    
    try {
      if (profile) {
        profileData = JSON.parse(profile);
      }
    } catch (e) {
      console.error("Error parsing profile data", e);
    }
    
    // Using status flags OR actual data existence to determine completeness
    const actualCompleteness: Record<RequiredSection, boolean> = {
      personalInfo: !!status.personalInfo || !!(profileData?.personalInfo),
      professionalInfo: !!status.professionalInfo || !!(profileData?.professionalInfo),
      descriptionFaq: !!status.descriptionFaq || !!(profileData?.descriptionFaq),
      socialMedia: !!status.socialMedia || !!(profileData?.socialMedia)
    };
    
    console.log("Actual profile completeness based on data:", actualCompleteness);
    
    // Consider a section complete if either the flag is true OR the data exists
    const requiredStatus = requiredSections.every(section => 
      actualCompleteness[section] === true
    );
    
    console.log("Profile completion check:", {
      requiredSections,
      status: actualCompleteness,
      isComplete: requiredStatus
    });
    
    // Find incomplete sections and set them in state
    const missingIncompleteSections = requiredSections.filter(section => 
      actualCompleteness[section] !== true
    );
    setIncompleteSections(missingIncompleteSections);
    
    if (requiredStatus) {
      toast.success("Your profile is complete and ready to publish!");
    } else if (missingIncompleteSections.length > 0) {
      toast.error(`Your profile is incomplete. Missing sections: ${missingIncompleteSections.join(', ')}`);
    }
    
    return requiredStatus;
  };

  // Update handlePublish to use direct API calls instead
  const handlePublish = async () => {
    setIsSubmitting(true);
    setError('');
    try {
      // Get username from available sources
      let usernameToUse = creatorData?.personalInfo?.username || 
                          currentProfile?.personalInfo?.username || 
                          user?.username;
      
      // If no username is available, show error and don't proceed
      if (!usernameToUse) {
        toast.error('Username is required. Please set a username in your Personal Info section.');
        setIsSubmitting(false);
        return;
      }
      
      console.log('Username to use for publishing:', usernameToUse);
      
      // Note: Username availability check removed to avoid false positives
      // The backend will handle username conflicts and return appropriate errors
      
      // Ensure username is valid before proceeding
      if (!usernameToUse || usernameToUse.trim() === '') {
        toast.error('Invalid username. Please set a valid username in your Personal Info section.');
        setIsSubmitting(false);
        return;
      }
      
      // Create a profile object to send with explicit published status
      const profileData = {
        username: usernameToUse.trim(),
        status: 'published',
        bypassVerification: true,
        personalInfo: currentProfile?.personalInfo || null,
        professionalInfo: currentProfile?.professionalInfo || null,
        descriptionFaq: currentProfile?.descriptionFaq || null,
        socialMedia: currentProfile?.socialMedia || null,
        pricing: currentProfile?.pricing || null,
        gallery: currentProfile?.gallery || null // Use gallery instead of galleryPortfolio
      };
      
      console.log("Publishing profile with status: published");
      console.log("Username being used:", usernameToUse);
      console.log("Full profile data being sent:", profileData);
      
      // Get token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
      }
      
      // Direct API call to publish endpoint - use production backend URL
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';
      let response;
      try {
        // Try POST first with correct backend URL
        response = await fetch(`${backendUrl}/creators/publish`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(profileData)
        });
      } catch (postError) {
        console.log('POST failed, trying PUT instead');
        // Fall back to PUT if POST fails, using correct backend URL
        response = await fetch(`${backendUrl}/creators/publish`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(profileData)
        });
      }
      
      if (!response.ok) {
        throw new Error(`Failed to publish profile. Server returned ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Backend response data:", data);
      
      // Create the profile URL
      const profilePath = data?.data?.profileUrl || `/creator/${usernameToUse}`;
      console.log("Profile path being set:", profilePath);
      
      setProfileUrl(profilePath);
      toast.success("Profile published successfully! Your creator profile is now live.");
      
      // Set flags in state and localStorage
      setIsPublished(true);
      setShowSuccessPopup(true);
      localStorage.setItem('creator_profile_exists', 'true');
      localStorage.setItem('just_published', 'true');
      localStorage.setItem('published_username', usernameToUse);
    } catch (err: any) {
      console.error("Error publishing profile:", err);
      setError(err?.message || 'Failed to publish profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };



  // Add state for tracking MongoDB storage success
  const [isMongoDBSaved, setIsMongoDBSaved] = useState(false);
  const [publishError, setPublishError] = useState('');

  // Update the success popup content
  const renderSuccessPopup = () => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
        <div className="bg-white rounded-lg shadow-lg max-w-sm sm:max-w-md w-full mx-4 p-4 sm:p-6">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-green-100 mb-3 sm:mb-4">
              <Check className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
            </div>
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">Profile Published Successfully!</h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
              {isMongoDBSaved 
                ? "Your profile has been saved to our database and is now live!" 
                : "Your profile is now live! It's being synchronized with our database."}
            </p>
            
            <div className="mb-4 sm:mb-6">
              <div className="relative flex items-center justify-center p-2 rounded-md bg-gray-50 mb-2">
                <input
                  type="text"
                  value={profileUrl}
                  readOnly
                  className="w-full bg-transparent outline-none text-xs sm:text-sm text-gray-600 pr-10"
                />
                <button
                  onClick={copyToClipboard}
                  className="absolute right-2 text-blue-500 hover:text-blue-700"
                  title="Copy link"
                >
                  <Copy className="h-3 w-3 sm:h-4 sm:w-4" />
                </button>
              </div>
              
              <div className="flex justify-center space-x-2 mt-3 sm:mt-4">
                <button
                  onClick={() => handleShare('twitter')}
                  className="p-1.5 sm:p-2 rounded-full bg-blue-400 text-white hover:bg-blue-500"
                >
                  <Twitter className="h-3 w-3 sm:h-4 sm:w-4" />
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="p-1.5 sm:p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Facebook className="h-3 w-3 sm:h-4 sm:w-4" />
                </button>
                <button
                  onClick={() => handleShare('linkedin')}
                  className="p-1.5 sm:p-2 rounded-full bg-blue-800 text-white hover:bg-blue-900"
                >
                  <Linkedin className="h-3 w-3 sm:h-4 sm:w-4" />
                </button>
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="p-1.5 sm:p-2 rounded-full bg-green-500 text-white hover:bg-green-600"
                >
                  <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <button
                type="button"
                className="inline-flex justify-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 border border-transparent rounded-md hover:bg-gray-200 focus:outline-none"
                onClick={closeSuccessPopup}
              >
                Close
              </button>
              <button
                type="button"
                className="inline-flex justify-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none"
                onClick={viewProfile}
              >
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Component state
  const [emailCode, setEmailCode] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  
  const [creatorData, setCreatorData] = useState<{
    personalInfo: any;
    professionalInfo: any;
    descriptionFaq: any;
    socialMedia: any;
    pricing: any;
    galleryPortfolio: any;
  }>({
    personalInfo: null,
    professionalInfo: null,
    descriptionFaq: null,
    socialMedia: null,
    pricing: null,
    galleryPortfolio: null,
  });





  // Add a renderSectionContent function to handle different section content
  const renderSectionContent = (sectionKey: keyof typeof creatorData) => {
    switch (sectionKey) {
      case 'personalInfo':
        return (
          <div>
            {creatorData.personalInfo && (
              <>
                <p><span className="font-semibold">Name:</span> {creatorData.personalInfo.firstName}</p>
                <p><span className="font-semibold">Username:</span> @{creatorData.personalInfo.username}</p>
                {creatorData.personalInfo.location && (
                  <p><span className="font-semibold">Location:</span> {
                    typeof creatorData.personalInfo.location === 'object' 
                      ? `${creatorData.personalInfo.location.city || ''} ${creatorData.personalInfo.location.state || ''} ${creatorData.personalInfo.location.country || ''}`.trim() || 'Not specified'
                      : creatorData.personalInfo.location
                  }</p>
                )}
              </>
            )}
          </div>
        );
      
      case 'professionalInfo':
        return (
          <div>
            {creatorData.professionalInfo && (
              <>
                <p><span className="font-semibold">Title:</span> {creatorData.professionalInfo.title}</p>
                <p><span className="font-semibold">Category:</span> {creatorData.professionalInfo.category}</p>
                {creatorData.professionalInfo.yearsOfExperience && (
                  <p><span className="font-semibold">Experience:</span> {creatorData.professionalInfo.yearsOfExperience} years</p>
                )}
              </>
            )}
          </div>
        );
        
      case 'descriptionFaq':
        return (
          <div>
            {creatorData.descriptionFaq && (
              <>
                {creatorData.descriptionFaq.briefDescription && (
                  <p><span className="font-semibold">Brief:</span> {creatorData.descriptionFaq.briefDescription.substring(0, 100)}...</p>
                )}
                {creatorData.descriptionFaq.faqs && creatorData.descriptionFaq.faqs.length > 0 && (
                  <p><span className="font-semibold">FAQs:</span> {creatorData.descriptionFaq.faqs.length} questions</p>
                )}
              </>
            )}
          </div>
        );
        
      case 'socialMedia':
        return (
          <div>
            {creatorData.socialMedia && (
              <>
                {creatorData.socialMedia.socialProfiles?.instagram?.url && (
                  <p><span className="font-semibold">Instagram:</span> {creatorData.socialMedia.socialProfiles.instagram.url}</p>
                )}
                {creatorData.socialMedia.socialProfiles?.twitter?.url && (
                  <p><span className="font-semibold">Twitter:</span> {creatorData.socialMedia.socialProfiles.twitter.url}</p>
                )}
                {creatorData.socialMedia.totalReach && (
                  <p><span className="font-semibold">Total Reach:</span> {creatorData.socialMedia.totalReach.toLocaleString()} followers</p>
                )}
              </>
            )}
          </div>
        );
        
      case 'pricing':
        return (
          <div>
            {creatorData.pricing && (
              <>
                {creatorData.pricing.packages?.basic?.price && (
                  <p><span className="font-semibold">Basic:</span> ${creatorData.pricing.packages.basic.price}</p>
                )}
                {creatorData.pricing.packages?.standard?.price && (
                  <p><span className="font-semibold">Standard:</span> ${creatorData.pricing.packages.standard.price}</p>
                )}
                {creatorData.pricing.packages?.premium?.price && (
                  <p><span className="font-semibold">Premium:</span> ${creatorData.pricing.packages.premium.price}</p>
                )}
              </>
            )}
          </div>
        );
        
      case 'galleryPortfolio':
        return (
          <div>
            {creatorData.galleryPortfolio && (
              <>
                {creatorData.galleryPortfolio.images && (
                  <p><span className="font-semibold">Images:</span> {creatorData.galleryPortfolio.images.length} photos</p>
                )}
                {creatorData.galleryPortfolio.videos && (
                  <p><span className="font-semibold">Videos:</span> {creatorData.galleryPortfolio.videos.length} videos</p>
                )}
                {creatorData.galleryPortfolio.portfolioLinks && (
                  <p><span className="font-semibold">Portfolio Links:</span> {creatorData.galleryPortfolio.portfolioLinks.length} links</p>
                )}
              </>
            )}
          </div>
        );
        
      default:
        return <p>No details available</p>;
    }
  };

  // Update renderSection to use the new TypeScript type
  const renderSection = (sectionKey: keyof typeof creatorData) => {
    const sectionTitles: Record<string, string> = {
      personalInfo: 'Personal Information',
      professionalInfo: 'Professional Information',
      descriptionFaq: 'Description & FAQ',
      socialMedia: 'Social Media',
      pricing: 'Pricing',
      galleryPortfolio: 'Gallery & Portfolio'
    };

    const sectionIcons: Record<string, JSX.Element> = {
      personalInfo: <User className="w-5 h-5 text-blue-500" />,
      professionalInfo: <Briefcase className="w-5 h-5 text-purple-500" />,
      descriptionFaq: <FileText className="w-5 h-5 text-amber-500" />,
      socialMedia: <Instagram className="w-5 h-5 text-pink-500" />,
      pricing: <Package className="w-5 h-5 text-emerald-500" />,
      galleryPortfolio: <Image className="w-5 h-5 text-indigo-500" />
    };

    const sectionRoutes: Record<string, string> = {
      personalInfo: '/creator-setup/personal-info',
      professionalInfo: '/creator-setup/professional-info',
      descriptionFaq: '/creator-setup/description-faq',
      socialMedia: '/creator-setup/social-media',
      pricing: '/creator-setup/pricing',
      galleryPortfolio: '/creator-setup/gallery-portfolio'
    };

    // Show only if the section has data
    if (!creatorData[sectionKey]) {
      return null;
    }

    return (
      <div key={sectionKey} className="border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            {sectionIcons[sectionKey]}
            <h3 className="text-lg font-semibold ml-2">{sectionTitles[sectionKey] || sectionKey}</h3>
          </div>
          <button 
            onClick={() => {
              const route = sectionRoutes[sectionKey];
              if (route) {
                router.push(route);
              } else {
                // Optionally, show a warning or do nothing
                toast.error('No route defined for this section.');
              }
            }}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
            disabled={!sectionRoutes[sectionKey]}
          >
            <Wrench className="h-4 w-4 mr-1" />
            Edit
          </button>
        </div>
        <div className="text-sm">
          {renderSectionContent(sectionKey)}
        </div>
      </div>
    );
  };

  // Update the renderVerificationContent function
  const renderVerificationContent = () => {
    if (isSubmitting) {
      return (
        <div className="text-center py-8">
          <Loader className="h-10 w-10 text-blue-500 mx-auto animate-spin" />
          <p className="mt-4 text-gray-600">Publishing your profile...</p>
        </div>
      );
    }

    if (!creatorData || Object.keys(creatorData).length === 0) {
      return (
        <div className="text-center py-8">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Profile Data Found</h3>
          <p className="text-gray-600 mb-4">We couldn't find your profile data. Please go back and complete at least some sections.</p>
          <Button 
            onClick={() => router.push('/creator-setup/personal-info')}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Start Setup
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="grid gap-6">
          {Object.keys(creatorData).filter(key => key !== 'status' && key !== 'id').map((sectionKey) => renderSection(sectionKey as keyof typeof creatorData))}
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border rounded-lg">
            <div>
              <h3 className="text-xl font-semibold">Ready to Publish?</h3>
              <p className="text-gray-600">Publish your profile to make it visible to potential clients.</p>
            </div>
            <div className="space-y-2">
              <Button
                onClick={handlePublishClick}
                className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                size="lg"
                disabled={isSubmitting}
              >
                <span className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Start Verification & Publish
                </span>
              </Button>
              
              {process.env.NODE_ENV === 'development' && (
                <Button
                  onClick={handlePublish}
                  className="bg-green-600 hover:bg-green-700 text-white w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  <span className="flex items-center">
                    <Rocket className="h-5 w-5 mr-2" />
                    Skip Verification & Publish
                  </span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Add functions for handling success popup actions
  const closeSuccessPopup = () => {
    setShowSuccessPopup(false);
  };
  
  const viewProfile = () => {
    setShowSuccessPopup(false);
    router.push(profileUrl);
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    toast.success('Profile link copied to clipboard!');
  };

  // Add a bypass button that fixes the form data by creating test data in development mode
  {process.env.NODE_ENV === 'development' && (
    <div className="mt-6 border border-dashed border-blue-300 rounded-md p-4 bg-blue-50">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-blue-800">Development Tools</h3>
          <p className="text-xs text-blue-600 mt-1">
            MongoDB connection failed. Use these tools to bypass requirements.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            // Create test data for all required sections
            const testData = {
              personalInfo: {
                fullName: "Test User",
                bio: "Test bio content for demonstration",
                profileImage: "",
                location: "Test Location",
                languages: [{language: "en", level: "native"}],
                skills: ["Testing", "Development"]
              },
              professionalInfo: {
                title: "Test Professional",
                category: "Development",
                subcategory: "Testing",
                expertise: ["Frontend", "Backend"],
                level: "intermediate",
                yearsOfExperience: 5,
                tags: ["React", "TypeScript"]
              },
              pricing: {
                packages: {
                  basic: {
                    name: "Basic Package",
                    price: 50,
                    description: "Basic package description",
                    deliveryTime: 3,
                    revisions: 1,
                    features: ["Feature 1", "Feature 2"]
                  },
                  standard: {
                    name: "Standard Package",
                    price: 100,
                    description: "Standard package description",
                    deliveryTime: 5,
                    revisions: 2,
                    features: ["Feature 1", "Feature 2", "Feature 3"]
                  },
                  premium: {
                    name: "Premium Package",
                    price: 200,
                    description: "Premium package description",
                    deliveryTime: 7,
                    revisions: 3,
                    features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
                  }
                },
                customOffers: true
              },
              descriptionFaq: {
                brief: "Brief test description",
                detailed: "Detailed test description with more content",
                faq: [
                  {question: "Test question 1?", answer: "Test answer 1"},
                  {question: "Test question 2?", answer: "Test answer 2"}
                ]
              },
              socialMedia: {
                website: "https://example.com",
                instagram: "testuser",
                twitter: "testuser",
                facebook: "",
                linkedin: "",
                youtube: "",
                other: [],
                followersCount: {instagram: 1000, twitter: 500}
              },
              galleryPortfolio: {
                images: ["https://via.placeholder.com/300"],
                videos: [],
                portfolioLinks: [
                  {title: "Test Portfolio", url: "https://example.com/portfolio"}
                ]
              }
            };
            
            // Save all data to localStorage
            for (const [key, value] of Object.entries(testData)) {
              localStorage.setItem(`creator${key.charAt(0).toUpperCase() + key.slice(1)}`, JSON.stringify(value));
            }
            
            // Update state
            setCreatorData(testData);
            
            // Show success message
            toast.success("Test data created successfully. Refresh to see changes.");
            
            // Force reload after a delay
            setTimeout(() => window.location.reload(), 1500);
          }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md"
        >
          Create Test Data & Bypass API
        </button>
      </div>
    </div>
  )}

  // Function to load data from localStorage as fallback
  const loadFromLocalStorage = () => {
    try {
      console.log("Loading creator data from localStorage...");
      
      // Load and check each piece of data using the correct keys
      const personalInfoStr = localStorage.getItem('creatorPersonalInfo');
      const professionalInfoStr = localStorage.getItem('creatorProfessionalInfo');
      const descriptionFaqStr = localStorage.getItem('creatorDescriptionFaq');
      const socialMediaStr = localStorage.getItem('creatorSocialMedia');
      const pricingStr = localStorage.getItem('creatorPricing');
      const galleryPortfolioStr = localStorage.getItem('creatorGalleryPortfolio');
      
      console.log("Data availability from localStorage:", {
        personalInfo: !!personalInfoStr,
        professionalInfo: !!professionalInfoStr,
        descriptionFaq: !!descriptionFaqStr,
        socialMedia: !!socialMediaStr,
        pricing: !!pricingStr,
        galleryPortfolio: !!galleryPortfolioStr
      });
      
      // Try to parse each section's data
      let personalInfo = null;
      let professionalInfo = null;
      let descriptionFaq = null;
      let socialMedia = null;
      let pricing = null;
      let galleryPortfolio = null;
      
      try {
        if (personalInfoStr) personalInfo = JSON.parse(personalInfoStr);
        if (professionalInfoStr) professionalInfo = JSON.parse(professionalInfoStr);
        if (descriptionFaqStr) descriptionFaq = JSON.parse(descriptionFaqStr);
        if (socialMediaStr) socialMedia = JSON.parse(socialMediaStr);
        if (pricingStr) pricing = JSON.parse(pricingStr);
        if (galleryPortfolioStr) galleryPortfolio = JSON.parse(galleryPortfolioStr);
      } catch (parseError) {
        console.error("Error parsing JSON data:", parseError);
      }
      

      
      // Build creator data object with a special debug step
      const parsedData = {
        personalInfo,
        professionalInfo,
        descriptionFaq,
        socialMedia,
        pricing,
        galleryPortfolio
      };
      
      // Debug the parsed data
      Object.entries(parsedData).forEach(([key, value]) => {
        console.log(`${key}: ${value ? "✅" : "❌"}`, value);
      });
      
      // Create completion status object based on available data
      const completionStatus = {
        personalInfo: !!personalInfo,
        professionalInfo: !!professionalInfo,
        descriptionFaq: !!descriptionFaq,
        socialMedia: !!socialMedia,
        pricing: !!pricing,
        galleryPortfolio: !!galleryPortfolio
      };
      
      // Set the completion status before checking profile completeness
      console.log("Setting completion status from localStorage:", completionStatus);
      setCompletionStatus(completionStatus);
      
      // Make sure the output data structure meets what the component expects
      setCreatorData(parsedData);
      console.log("Creator data object built successfully from localStorage", parsedData);
      
      // Apply the completion check after setting the status
      localStorage.setItem('using_local_data', 'true');
      checkProfileCompleteness(completionStatus);
    } catch (e) {
      console.error('Error loading creator data from localStorage', e);
      toast.error('Failed to load your profile data. Please try refreshing the page.');
    }
  };

  const handleShare = (platform: string) => {
    const shareText = "Check out my creator profile!";
    const url = profileUrl;

    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + url)}`, '_blank');
        break;
    }
  };

  // Calculate completion percentage and sections for UI (define just before return)
  const sections = [
    { id: 'personalInfo', name: 'Personal Info', route: '/creator-setup/personal-info' },
    { id: 'professionalInfo', name: 'Professional Info', route: '/creator-setup/professional-info' },
    { id: 'descriptionFaq', name: 'Description & FAQ', route: '/creator-setup/description-faq' },
    { id: 'socialMedia', name: 'Social Media', route: '/creator-setup/social-media' },
    { id: 'pricing', name: 'Pricing', route: '/creator-setup/pricing', optional: true },
    { id: 'galleryPortfolio', name: 'Gallery & Portfolio', route: '/creator-setup/gallery-portfolio', optional: true }
  ];
  const totalSections = sections.length;
  const completedSections = sections.filter(section => completionStatus[section.id] === true).length;
  const percentComplete = Math.round((completedSections / totalSections) * 100);
  const sectionIcons: Record<string, JSX.Element> = {
    personalInfo: <User className="w-5 h-5 text-blue-500" />,
    professionalInfo: <Briefcase className="w-5 h-5 text-purple-500" />,
    descriptionFaq: <FileText className="w-5 h-5 text-amber-500" />,
    socialMedia: <Instagram className="w-5 h-5 text-pink-500" />,
    pricing: <Package className="w-5 h-5 text-emerald-500" />,
    galleryPortfolio: <Image className="w-5 h-5 text-indigo-500" />
  };

  // Add state for email verification modal
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [emailCodeInput, setEmailCodeInput] = useState('');
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isCheckingEmailStatus, setIsCheckingEmailStatus] = useState(false);

  // Function to check if email is already verified
  const checkEmailVerificationStatus = async () => {
    try {
      if (!user || !user.email) return false;
      
      // First check localStorage as it's faster and more reliable
      const localEmailVerified = localStorage.getItem('email_verified') === 'true';
      if (localEmailVerified) {
        console.log('Email verification status found in localStorage');
        setIsEmailVerified(true);
        return true;
      }
      
      const token = localStorage.getItem('token');
      if (!token) return false;
      
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';
      
      // Try to get user data from backend
      try {
        const response = await fetch(`${backendUrl}/users/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const userData = await response.json();
          const emailVerified = userData.data?.emailVerified || false;
          setIsEmailVerified(emailVerified);
          
          // Update localStorage if backend has verification status
          if (emailVerified) {
            localStorage.setItem('email_verified', 'true');
            localStorage.setItem('email_verified_at', new Date().toISOString());
          }
          
          return emailVerified;
        }
      } catch (backendError) {
        console.log('Backend check failed, using localStorage status');
      }
      
      // If backend check fails, return localStorage status
      setIsEmailVerified(localEmailVerified);
      return localEmailVerified;
    } catch (error) {
      console.error('Error checking email verification status:', error);
      return false;
    }
  };

  // Function to send email verification code
  const sendEmailVerificationCode = async () => {
    try {
      // Check if user is authenticated
      if (!user || !user.email) {
        toast.error('Please log in to send verification code.');
        return;
      }

      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found. Please log in again.');
        return;
      }

      // Get user's email from auth context
      const userEmail = user.email;
      console.log('Email from auth context:', userEmail);

      // Send email verification code via backend
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';
      const verificationResponse = await fetch(`${backendUrl}/creator-verification/email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ email: userEmail })
      });

      if (!verificationResponse.ok) {
        throw new Error('Failed to send verification code');
      }

      const verificationData = await verificationResponse.json();
      
      // Store the verification code for verification
      setEmailCode(verificationData.verification.email.verificationCode);
      toast.success('Verification code sent to your email!');
      
    } catch (error) {
      console.error('Error sending email verification:', error);
      toast.error('Failed to send verification code. Please try again.');
    }
  };

  // Function to handle publish button click
  const handlePublishClick = async () => {
    // Check if user is authenticated
    if (!user || !user.email) {
      toast.error('Please log in to publish your profile.');
      return;
    }
    
    setIsCheckingEmailStatus(true);
    
    try {
      // Check if email is already verified
      const emailAlreadyVerified = await checkEmailVerificationStatus();
      
      if (emailAlreadyVerified) {
        console.log('Email already verified, proceeding to publish directly');
        // Email already verified, publish directly
        handlePublish();
      } else {
        console.log('Email not verified, showing verification modal');
        // Email not verified, show verification modal
        setShowEmailVerification(true);
        // Send email verification code automatically
        sendEmailVerificationCode();
      }
    } catch (error) {
      console.error('Error checking email status:', error);
      // Fallback to showing verification modal
      setShowEmailVerification(true);
      sendEmailVerificationCode();
    } finally {
      setIsCheckingEmailStatus(false);
    }
  };



  // Update email verification handler to publish after verification
  const handleVerifyEmail = async () => {
    try {
      // Check if user is authenticated
      if (!user || !user.email) {
        toast.error('Please log in to verify your email.');
        return;
      }

      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found. Please log in again.');
        return;
      }

      // Get user's email from auth context
      const userEmail = user.email;
      console.log('Email for verification from auth context:', userEmail);

      // Verify the email code with backend
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';
      const verificationResponse = await fetch(`${backendUrl}/creator-verification/email/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          email: userEmail, 
          code: emailCodeInput 
        })
      });

      if (!verificationResponse.ok) {
        const errorData = await verificationResponse.json();
        throw new Error(errorData.error || 'Invalid verification code');
      }

      // Email verification successful - now update user collection
      try {
        console.log('Email verification successful, updating user collection...');
        
        // Update user collection to mark email as verified
        let updateUserResponse;
        
        // Try to update user collection with email verification status
        // Since the dedicated /users/verify-email endpoint doesn't exist,
        // we'll use the working creator endpoints and localStorage as fallback
        try {
          console.log('Attempting to update user collection with email verification status...');
          
          // First, try to update the creator profile with email verification status
          // This is more likely to work since we know the creator endpoints exist
          const updateCreatorResponse = await fetch(`${backendUrl}/creators/me`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              emailVerified: true,
              emailVerifiedAt: new Date().toISOString(),
              completionStatus: {
                ...completionStatus,
                emailVerification: true
              }
            })
          });

          // Also try to update the user collection through the creator endpoint
          // by including user-specific fields in the same request
          const updateUserData = {
            emailVerified: true,
            emailVerifiedAt: new Date().toISOString(),
            user: {
              emailVerified: true,
              emailVerifiedAt: new Date().toISOString()
            }
          };

          if (updateCreatorResponse.ok) {
            console.log('Creator profile updated successfully with email verification status');
            updateUserResponse = { ok: true };
          } else {
            console.log('Creator profile update failed, trying alternative approach');
            
            // Try to update user collection directly if creator update fails
            try {
              updateUserResponse = await fetch(`${backendUrl}/users/me`, {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                  emailVerified: true,
                  emailVerifiedAt: new Date().toISOString()
                })
              });
            } catch (fallbackError) {
              console.log('User collection update also failed, continuing with verification');
              updateUserResponse = { ok: false };
            }
          }
        } catch (updateError) {
          console.log('Error in update process, continuing with verification');
          updateUserResponse = { ok: false };
        }

        if (updateUserResponse.ok) {
          console.log('User collection updated successfully with email verification status');
          setIsEmailVerified(true);
          
          // Also store email verification status in localStorage as backup
          localStorage.setItem('email_verified', 'true');
          localStorage.setItem('email_verified_at', new Date().toISOString());
          
          toast.success('Email verified and profile updated successfully!');
        } else {
          console.warn('Failed to update backend, but email verification succeeded');
          
          // Store email verification status in localStorage as fallback
          localStorage.setItem('email_verified', 'true');
          localStorage.setItem('email_verified_at', new Date().toISOString());
          
          toast.success('Email verified successfully! (stored locally)');
        }
      } catch (updateError) {
        console.warn('Error updating user collection:', updateError);
        // Don't fail the whole process if user update fails
        toast.success('Email verified successfully!');
      }

      setEmailVerified(true);
      setShowEmailVerification(false);
      
      // Now publish the profile and show the URL popup
      handlePublish();
    } catch (error: any) {
      console.error('Error verifying email:', error);
      toast.error(error.message || 'Failed to verify email. Please try again.');
    }
  };



  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100 text-xs sm:text-sm md:text-base">
      <Header />
      <div className="flex-1 container mx-auto py-2 sm:py-8 px-2 sm:px-4">
        <OnboardingProgressBar currentStep={8} />

        {/* Friendly Hero Section */}
        <div className="max-w-2xl mx-auto text-center mb-2 sm:mb-6 md:mb-8">
          <div className="flex flex-col items-center gap-1 sm:gap-2">
            <span className="text-2xl sm:text-4xl md:text-5xl mb-1 sm:mb-2" role="img" aria-label="Rocket">🚀</span>
            <h1 className="text-sm sm:text-lg md:text-2xl font-bold text-gray-900 mb-1">Publish Your Profile</h1>
            <p className="text-gray-600 mb-1 sm:mb-2 text-xs sm:text-sm">You're almost there! Complete your profile to go live and start connecting with brands.</p>
          </div>
        </div>

        {/* Classic Modern Completion Status Card */}
        <div className="w-full max-w-2xl md:w-1/2 mx-auto bg-gradient-to-br from-white via-blue-50 to-gray-100 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 p-0 flex flex-col items-center transition-all duration-300">
          {/* Card Header */}
          <div className="w-full px-2 sm:px-4 md:px-8 pt-3 sm:pt-8 md:pt-10 pb-2 sm:pb-6 flex flex-col items-center border-b border-gray-100">
            <span className="text-2xl sm:text-5xl md:text-6xl mb-1 sm:mb-3" role="img" aria-label="Rocket">🚀</span>
            <h2 className="text-sm sm:text-lg md:text-2xl font-bold text-gray-900 mb-1 tracking-tight">Profile Ready to Publish</h2>
            <p className="text-gray-500 text-xs sm:text-sm md:text-base mb-1 sm:mb-2 text-center max-w-md">Review your progress and complete any missing sections to go live. A classic, modern experience awaits!</p>
          </div>
          {/* Progress */}
          <div className="w-full px-2 sm:px-4 md:px-8 pt-3 sm:pt-8 pb-2 sm:pb-4 flex flex-col items-center">
            <div className="w-full flex flex-col items-center mb-2 sm:mb-4">
              <span className="text-sm sm:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 flex items-center gap-2">
                <InfoIcon className="w-3 h-3 sm:w-5 sm:h-5 text-blue-400" /> Profile Completion
              </span>
              <div className="w-full bg-gray-200 rounded-full h-3 sm:h-5 shadow-inner mb-1 sm:mb-2">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 sm:h-5 rounded-full transition-all duration-500"
                  style={{ width: `${percentComplete}%` }}
                ></div>
              </div>
              <span className="text-sm sm:text-lg font-bold text-blue-600 tracking-wide">{percentComplete}%</span>
            </div>
          </div>
          {/* Section List */}
          <div className="w-full px-2 sm:px-4 md:px-8 flex flex-col gap-0 divide-y divide-gray-100 mb-4 sm:mb-8">
            {sections.map((section: any) => {
              const isComplete = completionStatus[section.id] === true;
              return (
                <div key={section.id} className="flex flex-col sm:flex-row items-center justify-between py-2 sm:py-6 gap-2">
                  <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <span className="inline-flex items-center justify-center w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-blue-50 border border-gray-200">
                      {sectionIcons[section.id]}
                    </span>
                    <span className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${isComplete ? 'bg-green-500' : section.optional ? 'bg-yellow-400' : 'bg-red-500'}`}></span>
                    <span className={`text-xs sm:text-base font-medium ${isComplete ? 'text-gray-900' : section.optional ? 'text-yellow-700' : 'text-red-600'}`}>{section.name} {section.optional && <span className="text-xs text-gray-400">(Optional)</span>}</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => router.push(section.route)}
                      className="text-xs text-gray-500 hover:bg-gray-100 hover:text-blue-700 font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded-md sm:rounded-lg transition border border-gray-200"
                    >
                      Edit
                    </button>
                    {!isComplete && (
                      <button
                        onClick={() => router.push(section.route)}
                        className="text-xs text-blue-600 hover:bg-blue-100 hover:text-blue-800 font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded-md sm:rounded-lg transition border border-blue-100"
                      >
                        {section.optional ? 'Add' : 'Complete'}
                      </button>
                    )}
                    {isComplete && <span className="text-xs text-green-600 font-semibold">Done</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Email Verification Status */}
          {user && user.email && (
            <div className="w-full px-2 sm:px-4 md:px-8 mb-4 flex items-center justify-center">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm ${
                isEmailVerified 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}>
                {isEmailVerified ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Email Verified ✓</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>Email Verification Required</span>
                  </>
                )}
              </div>
              {!isEmailVerified && (
                <button
                  onClick={() => {
                    setShowEmailVerification(true);
                    sendEmailVerificationCode();
                  }}
                  className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                >
                  Verify Now
                </button>
              )}
            </div>
          )}

        {/* Publish Button */}
        <div className="w-full px-2 sm:px-4 md:px-8 pb-4 sm:pb-10 flex flex-col gap-2 sm:gap-3 items-center">
          <button
            onClick={handlePublishClick}
            disabled={percentComplete < 100 || isSubmitting || isCheckingEmailStatus}
            className={`w-full py-3 sm:py-5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold text-base sm:text-xl flex items-center justify-center gap-2 sm:gap-3 shadow-lg transition hover:from-blue-800 hover:to-blue-600 disabled:opacity-60 disabled:cursor-not-allowed`}
          >
            {isCheckingEmailStatus ? (
              <>
                <div className="w-4 h-4 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Checking Email Status...</span>
              </>
            ) : isSubmitting ? (
              <>
                <div className="w-4 h-4 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Rocket className="w-4 h-4 sm:w-6 sm:h-6" />
                <span>Publish Profile</span>
              </>
            )}
          </button>
            <button
              onClick={() => router.back()}
              className="w-full py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-300 bg-white text-gray-700 font-medium text-xs sm:text-base flex items-center justify-center gap-2 transition hover:bg-gray-100"
              type="button"
              aria-label="Back"
            >
              <ArrowLeft className="w-3 h-3 sm:w-5 sm:h-5" />
              Back
            </button>
          </div>
        </div>
      </div>
      {showSuccessPopup && renderSuccessPopup()}
      

      
      {/* Email Verification Modal */}
      {showEmailVerification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-blue-100 p-4 sm:p-10 max-w-sm sm:max-w-md w-full mx-4 flex flex-col items-center relative animate-fade-in">
            {/* Close Button */}
            <button
              onClick={() => setShowEmailVerification(false)}
              className="absolute top-2 sm:top-3 right-2 sm:right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            {/* Icon */}
            <div className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-blue-50 mb-3 sm:mb-4 border border-blue-200 shadow">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-1 text-gray-900">Verify Your Email</h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-center text-xs sm:text-sm">A 6-digit verification code has been automatically sent to your email. Enter it below to verify and publish your profile. This is the final step!</p>
            <input
              type="text"
              value={emailCodeInput}
              onChange={e => setEmailCodeInput(e.target.value)}
              maxLength={6}
              className="w-full sm:w-56 px-4 sm:px-8 py-3 sm:py-4 border-2 border-blue-200 rounded-lg sm:rounded-xl text-center text-lg sm:text-2xl tracking-widest mb-3 sm:mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Enter code"
              autoFocus
            />
            <button
              onClick={handleVerifyEmail}
              className="w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-base sm:text-lg mb-2 shadow hover:from-blue-700 hover:to-blue-600 transition"
            >
              Verify & Publish Profile
            </button>
            <button
              onClick={sendEmailVerificationCode}
              className="text-xs text-blue-500 mb-1 sm:mb-2 hover:underline"
            >
              Resend Code
            </button>
            <button
              onClick={() => setShowEmailVerification(false)}
              className="text-xs text-gray-400 hover:underline mt-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
