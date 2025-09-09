'use client';

import React, { useState, useEffect } from 'react';

// Add custom CSS for scrollbar hiding
const scrollbarHideStyles = `
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
`;
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { ArrowRight, ArrowLeft, Plus, Trash2, Check, Package, Clock, Star, Zap, Crown, Sparkles, DollarSign, Calendar, Target } from 'lucide-react';
import { OnboardingProgressBar } from '../OnboardingProgressBar';
import { toast } from 'react-hot-toast';
import { useCreatorProfileStore } from '../../store/creatorProfileStore';

// Define types for the pricing packages
interface PricingPackage {
  name: string;
  price: number;
  description: string;
  deliveryTime: number;
  features: string[];
}

interface PricingPackages {
  basic: PricingPackage;
  standard: PricingPackage;
  premium: PricingPackage;
}

const FEATURE_SUGGESTIONS = [
  "Instagram Reels",
    "Feed Post (Photo or Video)",
    "Carousel Post",
    "Instagram Stories",
    "Unboxing Video",
    "Tutorial / How-to Video",
    "Testimonial / Review",
    "Before & After Content",
    "Transformation / Results-based Posts",
    "Meme or Trend Integration",
    "Behind-the-Scenes Content",
    "Voiceover Reels or Lip Sync",
    "Stop-Motion Video",
    "UGC Creation (brand will post)",
    "Dedicated YouTube Video",
    "Product Review Video",
    "Mention in Existing Video (Mid-roll/Shoutout)",
    "Haul / Collection Video Featuring Brand",
    "Challenge or Trend Video with Product",
    "Vlog Integration (Lifestyle / Travel)",
    "YouTube Shorts (Brand Focused)"
];

export const CreatorPricing = () => {
  const router = useRouter();
  const { updateCurrentProfile } = useCreatorProfileStore();
  
  const [packages, setPackages] = useState<PricingPackages>({
    basic: {
      name: '',
      price: 0,
      description: '',
      deliveryTime: 1,
      features: []
    },
    standard: {
      name: '',
      price: 0,
      description: '',
      deliveryTime: 1,
      features: []
    },
    premium: {
      name: '',
      price: 0,
      description: '',
      deliveryTime: 1,
      features: []
    }
  });
  
  const [customOffers, setCustomOffers] = useState(true);
  const [newFeature, setNewFeature] = useState('');
  const [activePackage, setActivePackage] = useState<'basic' | 'standard' | 'premium'>('basic');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [availableFeatures, setAvailableFeatures] = useState<string[]>([]);
  const [featuresLoading, setFeaturesLoading] = useState(false);

  // Fetch existing data when component mounts
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No authentication token found');
        }

        // Fetch existing profile data from backend
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/creators/me`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            // Profile doesn't exist yet, that's okay
            setIsLoading(false);
            return;
          }
          throw new Error('Failed to fetch profile data');
        }

        const data = await response.json();


        if (data.success && data.data) {
          const profile = data.data;
          
          // Prefill form data if it exists
          if (profile.pricing) {
            const pricing = profile.pricing;
            // Update packages with fetched data
            const newPackages = {
              basic: {
                name: 'Basic Package',
                price: pricing.basic?.price || 0,
                description: pricing.basic?.description || '',
                deliveryTime: pricing.basic?.deliveryTime || 1,
                features: pricing.basic?.features || []
              },
              standard: {
                name: 'Standard Package',
                price: pricing.standard?.price || 0,
                description: pricing.standard?.description || '',
                deliveryTime: pricing.standard?.deliveryTime || 1,
                features: pricing.standard?.features || []
              },
              premium: {
                name: 'Premium Package',
                price: pricing.premium?.price || 0,
                description: pricing.premium?.description || '',
                deliveryTime: pricing.premium?.deliveryTime || 1,
                features: pricing.premium?.features || []
              }
            };
            setPackages(newPackages);
            setCustomOffers(pricing.customPackages !== undefined ? pricing.customPackages : true);
            
            // Collect all features from all packages for suggestions
            const allFeatures = [
              ...(pricing.basic?.features || []),
              ...(pricing.standard?.features || []),
              ...(pricing.premium?.features || [])
            ];
            
            // Remove duplicates and add to available features
            const uniqueFeatures = [...new Set(allFeatures)];
            setAvailableFeatures(uniqueFeatures);

          }
        }
      } catch (err) {

        // Don't show error toast as this might be a new user
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProfileData();
  }, []); // Empty dependency array means this runs once on mount

  const updatePackage = (pkg: 'basic' | 'standard' | 'premium', field: string, value: any) => {
    setPackages({
      ...packages,
      [pkg]: {
        ...packages[pkg],
        [field]: value
      }
    });
  };
  
  const addFeature = () => {
    if (!newFeature.trim()) return;
    
    const trimmedFeature = newFeature.trim();
    
    // Check for duplicates
    if (packages[activePackage].features.includes(trimmedFeature)) {
      return; // Don't add duplicate features
    }
    
    const updatedPackages = { ...packages };
    updatedPackages[activePackage].features.push(trimmedFeature);
    
    setPackages(updatedPackages);
    setNewFeature('');
  };
  
  const removeFeature = (pkg: 'basic' | 'standard' | 'premium', index: number) => {
    const updatedPackages = { ...packages };
    updatedPackages[pkg].features.splice(index, 1);
    
    setPackages(updatedPackages);
  };
  
  const validatePricing = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Check for required fields
    ['basic', 'standard', 'premium'].forEach((pkg) => {
      const pkgData = packages[pkg as keyof typeof packages];
      
      if (!pkgData.name.trim()) {
        newErrors[`${pkg}.name`] = 'Package name is required';
      }
      
      if (!pkgData.price || pkgData.price <= 0) {
        newErrors[`${pkg}.price`] = 'Valid price is required';
      }
      
      if (!pkgData.description.trim()) {
        newErrors[`${pkg}.description`] = 'Description is required';
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async () => {
    if (validatePricing()) {
      setIsSubmitting(true);
      setApiError(null);
      
      try {
        // Check if all three packages are filled
        const allPackagesFilled = (['basic', 'standard', 'premium'] as Array<'basic' | 'standard' | 'premium'>).every(pkg => {
          const p = packages[pkg];
          return p.name && p.price > 0 && p.description;
        });
        const completionStatus = allPackagesFilled;

        if (!allPackagesFilled) {
          setApiError('Please fill all required fields for all packages (name, price, description)');
          toast.error('All packages must be complete');
          setIsSubmitting(false);
          return;
        }

        // Prepare update data (do not overwrite other completionStatus fields)
        let prevCompletion = {};
        try {
          const token = localStorage.getItem('token');
          const prevRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/creators/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (prevRes.ok) {
            const prevJson = await prevRes.json();
            prevCompletion = prevJson.data?.completionStatus || {};
          }
        } catch {}

        const updateData = {
          pricing: {
            ...packages
          },
          completionStatus: {
            ...prevCompletion,
            pricing: completionStatus
          }
        };
        
        // Log the data being sent to the database

        
        // Save to database using the API
        const token = localStorage.getItem('token');
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/creators/me`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updateData),
        });

        const result = await response.json();


        if (!response.ok) {
          throw new Error(result.message || 'Failed to update profile');
        }
        
        // Update store
        updateCurrentProfile('pricing', updateData.pricing);
        
        // Show success message
        toast.success('Pricing information saved successfully to the database!');
        
        // Navigate to the next step
        router.push('/creator-setup/gallery-portfolio');
      } catch (error: any) {

        setApiError(error.message || 'Failed to save pricing data. Please try again.');
        toast.error('Failed to save pricing data. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Package configuration for icons and colors
  const packageConfig = {
    basic: { 
      icon: Package, 
      color: 'from-blue-500 to-blue-600', 
      bgColor: 'bg-blue-50', 
      textColor: 'text-blue-700', 
      borderColor: 'border-blue-200',
      label: 'Basic Package'
    },
    standard: { 
      icon: Zap, 
      color: 'from-purple-500 to-purple-600', 
      bgColor: 'bg-purple-50', 
      textColor: 'text-purple-700', 
      borderColor: 'border-purple-200',
      label: 'Standard Package'
    },
    premium: { 
      icon: Crown, 
      color: 'from-amber-500 to-amber-600', 
      bgColor: 'bg-amber-50', 
      textColor: 'text-amber-700', 
      borderColor: 'border-amber-200',
      label: 'Premium Package'
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: scrollbarHideStyles }} />
      <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <OnboardingProgressBar currentStep={5} />

      <div className="max-w-5xl mx-auto px-4 py-4 h-[calc(100vh-80px)] overflow-y-auto">
        {/* Header Section */}
        <div className="text-center mb-3">
          <div className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md mb-1 shadow-sm">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-base sm:text-lg lg:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-1">
            Set Your Pricing
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto text-xs leading-relaxed">
            Create compelling service packages that showcase your value and attract the perfect clients
          </p>
        </div>

        {/* Package Overview Cards */}
        <div className="mb-3">
          {/* Desktop Grid View */}
          <div className="hidden md:grid md:grid-cols-3 gap-3">
            {(['basic', 'standard', 'premium'] as const).map((pkg, index) => {
              const config = packageConfig[pkg];
              const Icon = config.icon;
              const isActive = activePackage === pkg;
              const packageData = packages[pkg];
              
              return (
                <div
                  key={pkg}
                  className={`relative group cursor-pointer transition-all duration-300 ${
                    isActive 
                      ? 'transform -translate-y-2 scale-105' 
                      : 'hover:transform hover:-translate-y-1 hover:scale-102'
                  }`}
                  onClick={() => setActivePackage(pkg)}
                >
                  {/* Popular badge for standard */}
                  {pkg === 'standard' && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md">
                        ⭐ Most Popular
                      </div>
                    </div>
                  )}
                  
                                  <div className={`relative bg-white rounded-lg p-3 border-2 transition-all duration-300 ${
                  isActive ? config.borderColor : 'border-gray-200'
                } ${isActive ? 'shadow-md' : 'shadow-sm hover:shadow-md'}`}>
                  
                  {/* Header */}
                  <div className="text-center mb-3">
                    <div className={`inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br ${config.color} rounded-md mb-2 shadow-sm`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 capitalize mb-1">{config.label}</h3>
                    <div className="flex items-center justify-center mb-1">
                      <DollarSign className="w-3 h-3 text-gray-400 mr-1" />
                      <span className="text-lg font-bold text-gray-900">₹{packageData.price || 0}</span>
                    </div>
                    <p className="text-gray-500 text-xs">Starting price</p>
                  </div>

                  {/* Quick Info */}
                  <div className="space-y-1 mb-3">
                    <div className="flex items-center text-xs text-gray-600">
                      <Clock className="w-3 h-3 mr-1 text-gray-400" />
                      <span>{packageData.deliveryTime || 1} days delivery</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <Target className="w-3 h-3 mr-1 text-gray-400" />
                      <span>{packageData.features.length} features included</span>
                    </div>
                  </div>

                  {/* Features Preview */}
                  <div className="space-y-1 mb-3">
                    {packageData.features.slice(0, 1).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-700">
                        <Check className="w-3 h-3 text-green-500 mr-1 flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                    {packageData.features.length > 1 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{packageData.features.length - 1} more features
                      </div>
                    )}
                    {packageData.features.length === 0 && (
                      <div className="text-xs text-gray-400 italic text-center">No features added yet</div>
                    )}
                  </div>

                  {/* Edit Button */}
                  <button
                    className={`w-full py-1.5 px-2 rounded-md font-medium transition-all duration-300 text-xs ${
                      isActive
                        ? `bg-gradient-to-r ${config.color} text-white shadow-sm`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {isActive ? 'Currently Editing' : 'Edit Package'}
                  </button>
                </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Horizontal Slider */}
          <div className="md:hidden">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {(['basic', 'standard', 'premium'] as const).map((pkg, index) => {
                const config = packageConfig[pkg];
                const Icon = config.icon;
                const isActive = activePackage === pkg;
                const packageData = packages[pkg];
                
                return (
                  <div
                    key={pkg}
                    className={`relative flex-shrink-0 w-80 cursor-pointer transition-all duration-300 ${
                      isActive 
                        ? 'transform scale-105' 
                        : 'hover:scale-102'
                    }`}
                    onClick={() => setActivePackage(pkg)}
                  >
                    {/* Popular badge for standard */}
                    {pkg === 'standard' && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                          ⭐ Most Popular
                        </div>
                      </div>
                    )}
                    
                                    <div className={`relative bg-white rounded-lg p-3 border-2 transition-all duration-300 ${
                  isActive ? config.borderColor : 'border-gray-200'
                } ${isActive ? 'shadow-md' : 'shadow-sm hover:shadow-md'}`}>
                  
                  {/* Header */}
                  <div className="text-center mb-2">
                    <div className={`inline-flex items-center justify-center w-6 h-6 bg-gradient-to-br ${config.color} rounded-md mb-1 shadow-sm`}>
                      <Icon className="w-3 h-3 text-white" />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 capitalize mb-1">{config.label}</h3>
                    <div className="flex items-center justify-center mb-1">
                      <DollarSign className="w-2 h-2 text-gray-400 mr-1" />
                      <span className="text-base font-bold text-gray-900">₹{packageData.price || 0}</span>
                    </div>
                    <p className="text-gray-500 text-xs">Starting price</p>
                  </div>

                  {/* Quick Info */}
                  <div className="space-y-1 mb-2">
                    <div className="flex items-center text-xs text-gray-600">
                      <Clock className="w-2 h-2 mr-1 text-gray-400" />
                      <span>{packageData.deliveryTime || 1} days delivery</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <Target className="w-2 h-2 mr-1 text-gray-400" />
                      <span>{packageData.features.length} features included</span>
                    </div>
                  </div>

                  {/* Features Preview */}
                  <div className="space-y-1 mb-2">
                    {packageData.features.slice(0, 1).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-700">
                        <Check className="w-2 h-2 text-green-500 mr-1 flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                    {packageData.features.length > 1 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{packageData.features.length - 1} more features
                      </div>
                    )}
                    {packageData.features.length === 0 && (
                      <div className="text-xs text-gray-400 italic text-center">No features added yet</div>
                    )}
                  </div>

                  {/* Edit Button */}
                  <button
                    className={`w-full py-1 px-2 rounded-md font-medium transition-all duration-300 text-xs ${
                      isActive
                        ? `bg-gradient-to-r ${config.color} text-white shadow-sm`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {isActive ? 'Currently Editing' : 'Edit Package'}
                  </button>
                </div>
                  </div>
                );
              })}
            </div>
            
            {/* Mobile Slider Indicators */}
            <div className="flex justify-center space-x-2 mt-3">
              {(['basic', 'standard', 'premium'] as const).map((pkg, index) => (
                <div
                  key={pkg}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activePackage === pkg ? 'bg-blue-600 w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Active Package Editor */}
        <div className="bg-white rounded-md shadow-sm p-2 mb-2 border border-gray-100">
          <div className="flex items-center mb-2">
            <div className={`inline-flex items-center justify-center w-6 h-6 bg-gradient-to-br ${packageConfig[activePackage].color} rounded-md mr-2`}>
              {activePackage === 'basic' && <Package className="w-3 h-3 text-white" />}
              {activePackage === 'standard' && <Zap className="w-3 h-3 text-white" />}
              {activePackage === 'premium' && <Crown className="w-3 h-3 text-white" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900 capitalize mb-1">
                Edit {packageConfig[activePackage].label}
              </h2>
              <p className="text-gray-600 text-xs">Configure your {activePackage} service offering</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid gap-2">
            {/* Name and Price Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800 mb-1 flex items-center">
                  <Package className="w-3 h-3 mr-2 text-blue-600" />
                  Package Name
                </label>
                <input
                  type="text"
                  value={packages[activePackage].name}
                  onChange={(e) => updatePackage(activePackage, 'name', e.target.value)}
                  className={`w-full px-2 py-1.5 border-2 rounded-md bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all duration-300 text-sm ${
                    errors[`${activePackage}.name`] ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-gray-200'
                  }`}
                  placeholder={`e.g., ${packageConfig[activePackage].label}`}
                />
                {errors[`${activePackage}.name`] && (
                  <p className="mt-2 text-xs text-red-600 flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2"></span>
                    {errors[`${activePackage}.name`]}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800 mb-1 flex items-center">
                  <DollarSign className="w-3 h-3 mr-2 text-green-600" />
                  Price (INR)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-base font-semibold">₹</span>
                  <input
                    type="number"
                    value={packages[activePackage].price}
                    onChange={(e) => updatePackage(activePackage, 'price', parseInt(e.target.value) || 0)}
                    className={`w-full pl-6 pr-2 py-1.5 border-2 rounded-md bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-100 focus:border-green-400 transition-all duration-300 text-sm ${
                      errors[`${activePackage}.price`] ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-gray-200'
                    }`}
                    min="1"
                    step="1"
                    placeholder="0"
                  />
                </div>
                {errors[`${activePackage}.price`] && (
                  <p className="mt-2 text-xs text-red-600 flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2"></span>
                    {errors[`${activePackage}.price`]}
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-800 mb-1 flex items-center">
                <Star className="w-3 h-3 mr-2 text-purple-600" />
                Package Description
              </label>
              <textarea
                value={packages[activePackage].description}
                onChange={(e) => updatePackage(activePackage, 'description', e.target.value)}
                className={`w-full px-2 py-1.5 border-2 rounded-md bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:border-purple-400 transition-all duration-300 text-xs resize-none ${
                  errors[`${activePackage}.description`] ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-gray-200'
                }`}
                rows={2}
                placeholder="Describe what's included in this package, what makes it special, and what clients can expect..."
              ></textarea>
              {errors[`${activePackage}.description`] && (
                <p className="mt-2 text-xs text-red-600 flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2"></span>
                  {errors[`${activePackage}.description`]}
                </p>
              )}
            </div>

            {/* Delivery Time */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-800 mb-1 flex items-center">
                <Clock className="w-3 h-3 mr-2 text-orange-600" />
                Delivery Time
              </label>
              <div className="relative max-w-xs">
                <input
                  type="number"
                  value={packages[activePackage].deliveryTime}
                  onChange={(e) => updatePackage(activePackage, 'deliveryTime', parseInt(e.target.value) || 1)}
                  className="w-full px-2 py-1.5 pr-10 border-2 border-gray-200 rounded-md bg-gray-50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 transition-all duration-300 text-sm"
                  min="1"
                  max="30"
                />
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium text-sm">
                  days
                </span>
              </div>
              <p className="text-xs text-gray-600 flex items-center">
                <Calendar className="w-3 h-3 mr-2" />
                How many days will it take to complete this package?
              </p>
            </div>

            {/* Features Section */}
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-gray-800 mb-1 flex items-center">
                <Target className="w-3 h-3 mr-2 text-indigo-600" />
                Package Features
              </label>
              
              {/* Feature Tags */}
              <div className="mb-1">
                {packages[activePackage].features.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {packages[activePackage].features.map((feature, index) => (
                      <div key={index} className="group relative">
                        <span className={`inline-flex items-center px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${packageConfig[activePackage].bgColor} ${packageConfig[activePackage].textColor} border ${packageConfig[activePackage].borderColor} shadow-sm hover:shadow-md`}>
                          <Check className="w-3 h-3 mr-2" />
                          {feature}
                          <button
                            type="button"
                            onClick={() => removeFeature(activePackage, index)}
                            className="ml-2 p-1 rounded-full hover:bg-red-100 text-red-500 hover:text-red-700 transition-colors duration-200"
                            aria-label={`Remove ${feature}`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
                    <Target className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium text-base mb-1">No features added yet</p>
                    <p className="text-gray-400 text-xs">Start adding features to make your package attractive</p>
                  </div>
                )}
              </div>

              {/* Add Feature Input */}
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Plus className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={newFeature}
                      onChange={(e) => setNewFeature(e.target.value)}
                      className="w-full pl-8 pr-2 py-1.5 border-2 border-gray-200 rounded-md bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all duration-300 text-xs"
                      placeholder="Type to search or add a custom feature..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && newFeature.trim()) {
                          e.preventDefault();
                          addFeature();
                        }
                      }}
                    />
                    
                    {/* Autocomplete dropdown */}
                    {newFeature.trim() && (
                      <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl max-h-48 overflow-y-auto">
                        {(() => {
                          // Combine backend features with static suggestions
                          const combinedSuggestions = [...new Set([...availableFeatures, ...FEATURE_SUGGESTIONS])];
                          const filteredSuggestions = combinedSuggestions.filter(
                            (s) =>
                              s.toLowerCase().includes(newFeature.trim().toLowerCase()) &&
                              !packages[activePackage].features.includes(s)
                          );
                          
                          return filteredSuggestions.length === 0 ? (
                            <div className="px-4 py-3 text-gray-400 text-xs text-center">
                              No suggestions found. Click "Add" to add "{newFeature.trim()}"
                            </div>
                          ) : (
                            <div className="py-2">
                              <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                                Suggested Features
                              </div>
                              {filteredSuggestions.map((suggestion) => (
                              <button
                                key={suggestion}
                                type="button"
                                className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 text-xs text-gray-700 transition-all duration-150 flex items-center group"
                                onClick={() => {
                                  updatePackage(activePackage, 'features', [...packages[activePackage].features, suggestion]);
                                  setNewFeature('');
                                }}
                              >
                                <Plus className="w-3 h-3 mr-3 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        );
                        })()}
                      </div>
                    )}
                  </div>
                  
                  {/* Add Button */}
                  <button
                    type="button"
                    onClick={addFeature}
                    disabled={!newFeature.trim() || packages[activePackage].features.includes(newFeature.trim())}
                    className={`px-4 py-1.5 rounded-md font-medium transition-all duration-300 text-xs flex items-center gap-2 shadow-sm ${
                      newFeature.trim() && !packages[activePackage].features.includes(newFeature.trim())
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 hover:shadow-md transform hover:-translate-y-0.5'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Plus className="w-3 h-3" />
                    Add
                  </button>
                </div>
                
                <p className="text-xs text-gray-600 flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                  Select from suggestions, type your own, or click "Add" to include features.
                </p>
              </div>
            </div>
          </div>
          
          
          {/* Custom Offers Section */}
          <div className="mt-2 pt-2 border-t border-gray-200">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-md p-2 border border-indigo-100">
              <div className="flex items-start space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-5 h-5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-md flex items-center justify-center shadow-sm">
                    <Zap className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 mb-1">Custom Offers</h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Allow clients to request services outside of your standard packages. This gives you flexibility to handle unique projects and potentially earn more.
                      </p>
                    </div>
                    <div className="ml-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          id="customOffers"
                          checked={customOffers}
                          onChange={(e) => setCustomOffers(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-indigo-500 peer-checked:to-purple-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* API Error Message */}
          {apiError && (
            <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-red-700 flex items-start">
              <div className="w-6 h-6 bg-red-500 rounded-full mr-4 flex-shrink-0 flex items-center justify-center mt-1">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <div>
                <p className="font-semibold text-lg mb-2">Error saving pricing</p>
                <p className="text-base text-red-600">{apiError}</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-3 pb-12">
          <button
            type="button"
            onClick={() => router.push('/creator-setup/social-media')}
            className="flex items-center space-x-2 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg text-gray-700 font-semibold text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 group shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back</span>
          </button>
          
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-sm shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all duration-300 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed transform-none hover:transform-none' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Saving Pricing...</span>
              </>
            ) : (
              <>
                <span>Continue to Gallery</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
    </>
  );
};