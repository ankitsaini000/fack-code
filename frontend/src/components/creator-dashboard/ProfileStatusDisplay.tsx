'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, Edit3, ArrowRight, Loader2 } from 'lucide-react';

interface ProfileStatusData {
  status: 'draft' | 'published' | 'suspended';
  onboardingStep: string;
  isComplete: boolean;
}

export default function ProfileStatusDisplay() {
  const [statusData, setStatusData] = useState<ProfileStatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProfileStatus();
  }, []);

  const fetchProfileStatus = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      
      // Fetch profile data to get status and onboarding step
      const response = await fetch(`${API_BASE_URL}/creators/profile-data`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        const profileData = data.data;
        
        setStatusData({
          status: profileData.status || 'draft',
          onboardingStep: profileData.onboardingStep || 'personal-info',
          isComplete: profileData.status === 'published'
        });
      }
    } catch (error) {
      console.error('Error fetching profile status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = () => {
    // Redirect to the appropriate onboarding step
    router.push(`/creator-setup/${statusData?.onboardingStep || 'personal-info'}`);
  };

  if (loading) {
    return (
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-gray-500" />
          <span className="ml-2 text-gray-600">Loading profile status...</span>
        </div>
      </div>
    );
  }

  if (!statusData) {
    return null;
  }

  return (
    <div className="mb-6">
      {statusData.status === 'published' ? (
        // Live/Published Status
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-sm border border-green-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-2 mr-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  Profile Status: <span className="text-green-600">Live</span>
                </h3>
                <p className="text-sm text-gray-600">
                  Your profile is live and visible to brands
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
          </div>
        </div>
      ) : (
        // Draft Status
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl shadow-sm border border-amber-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-amber-100 rounded-full p-2 mr-3">
                <Edit3 className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  Profile Status: <span className="text-amber-600">Draft</span>
                </h3>
                <p className="text-sm text-gray-600">
                  Complete your profile to make it live and visible to brands
                </p>
              </div>
            </div>
            <button
              onClick={handleCompleteProfile}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <span>Complete Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
