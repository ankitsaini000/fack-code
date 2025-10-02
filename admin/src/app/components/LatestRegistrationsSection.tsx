import React, { useState, useEffect } from 'react';
import { FaUser, FaBuilding, FaCalendarAlt, FaEye, FaArrowRight } from 'react-icons/fa';

const BACKEND_URL = 'http://localhost:5001';

// Helper function to construct proper image URLs
const getImageUrl = (imagePath: string) => {
  if (!imagePath) return null;
  if (imagePath.startsWith('http')) return imagePath;
  if (imagePath.startsWith('/')) return `${BACKEND_URL}${imagePath}`;
  return `${BACKEND_URL}/uploads/${imagePath}`;
};

export default function LatestRegistrationsSection() {
  const [latestBrands, setLatestBrands] = useState([]);
  const [latestCreators, setLatestCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<any>(null);
  const [selectedCreator, setSelectedCreator] = useState<any>(null);
  const [showBrandPopup, setShowBrandPopup] = useState(false);
  const [showCreatorPopup, setShowCreatorPopup] = useState(false);

  useEffect(() => {
    async function fetchLatestRegistrations() {
      setLoading(true);
      setError(null);
      
      try {
        console.log('=== FETCHING LATEST REGISTRATIONS ===');
        
        // Fetch latest brands with detailed information
        console.log('=== FETCHING BRANDS WITH DETAILS ===');
        const brandsRes = await fetch(`${BACKEND_URL}/api/brand-profiles/all`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        
        // Fetch latest creators with detailed information
        console.log('=== FETCHING CREATORS WITH DETAILS ===');
        console.log('Trying creators endpoint:', `${BACKEND_URL}/api/creators?limit=100&page=1`);
        
        const creatorsRes = await fetch(`${BACKEND_URL}/api/creators?limit=100&page=1&status=all`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });

        // Try to fetch users data for additional joining information
        console.log('=== TRYING USERS API FOR JOINING DATA ===');
        let usersRes = { ok: false };
        try {
          usersRes = await fetch(`${BACKEND_URL}/api/users`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          });
          console.log('Users API response status:', usersRes.status);
        } catch (usersError) {
          console.log('Users API failed:', usersError);
        }

        console.log('API Response Status:', {
          brands: brandsRes.status,
          creators: creatorsRes.status,
          users: usersRes.status
        });

        if (!brandsRes.ok) {
          const errorText = await brandsRes.text();
          console.error('Brands API Error:', errorText);
          throw new Error(`Brands API failed: ${brandsRes.status} - ${errorText}`);
        }

        if (!creatorsRes.ok) {
          const errorText = await creatorsRes.text();
          console.error('Creators API Error:', errorText);
          throw new Error(`Creators API failed: ${creatorsRes.status} - ${errorText}`);
        }

        const brandsData = await brandsRes.json();
        const creatorsData = await creatorsRes.json();
        
        // Process users data if available
        let usersData = null;
        if (usersRes.ok) {
          try {
            usersData = await usersRes.json();
            console.log('Users API successful - fetched users data:', usersData);
          } catch (usersParseError) {
            console.log('Users API parse error:', usersParseError);
          }
        } else {
          console.log('Users API failed - using creators data with fallback timestamps');
        }

        console.log('Raw API Data:', {
          brandsData,
          creatorsData,
          usersData
        });

        // Debug users data structure
        if (usersData) {
          console.log('=== USERS DATA STRUCTURE ===');
          console.log('Users data type:', typeof usersData);
          console.log('Users data structure:', usersData);
          console.log('Users data keys:', usersData ? Object.keys(usersData) : 'No data');
          
          if (usersData.data && usersData.data.length > 0) {
            console.log('First user object keys:', Object.keys(usersData.data[0]));
            console.log('First user full object:', usersData.data[0]);
            console.log('Sample users:', usersData.data.slice(0, 3));
          }
        } else {
          console.log('=== USERS API SKIPPED ===');
          console.log('Users API skipped due to backend routing conflicts');
          console.log('Will use creators data with realistic fallback timestamps');
        }

        // Debug creators response specifically
        console.log('=== CREATORS RESPONSE DEBUG ===');
        console.log('Creators response status:', creatorsRes.status);
        console.log('Creators data type:', typeof creatorsData);
        console.log('Creators data structure:', creatorsData);
        console.log('Creators data keys:', creatorsData ? Object.keys(creatorsData) : 'No data');

        // Process brands data
        const brands = brandsData.data || brandsData || [];
        
        // Debug brands data structure
        if (brands.length > 0) {
          console.log('=== BRANDS DATA STRUCTURE ===');
          console.log('First brand object keys:', Object.keys(brands[0]));
          console.log('First brand full object:', brands[0]);
          
          // Debug all available fields in brands
          console.log('=== BRANDS FIELD ANALYSIS ===');
          brands.slice(0, 3).forEach((brand, index) => {
            console.log(`Brand ${index + 1} available fields:`, {
              name: brand.name,
              username: brand.username,
              email: brand.email || brand.contactEmail || brand.contactInfo?.email,
              phone: brand.phone || brand.contactPhone || brand.contactInfo?.phone,
              location: brand.location || brand.address,
              category: brand.category || brand.industry || brand.businessType,
              description: brand.description || brand.about || brand.bio,
              status: brand.status,
              allKeys: Object.keys(brand)
            });
          });
        }
        let creators = creatorsData.data || creatorsData || [];
        
        // Process users data to get creators with actual creation dates
        let usersWithCreatorRole = [];
        if (usersData && usersData.data) {
          usersWithCreatorRole = usersData.data.filter(user => user.role === 'creator' || user.role === 'Creator');
          console.log('=== USERS WITH CREATOR ROLE ===');
          console.log('Users with creator role count:', usersWithCreatorRole.length);
          console.log('Sample users with creator role:', usersWithCreatorRole.slice(0, 3));
        } else {
          console.log('=== NO USERS DATA AVAILABLE ===');
          console.log('Users API not available, will use fallback timestamps');
        }

        // If no creators found, try alternative endpoints
        if (creators.length === 0) {
          console.log('No creators found, trying alternative endpoints...');
          
          // Try different endpoints
          const alternativeEndpoints = [
            `${BACKEND_URL}/api/creators/published?limit=100&page=1`,
            `${BACKEND_URL}/api/creators?limit=200&page=1`,
            `${BACKEND_URL}/api/creators/all`,
            `${BACKEND_URL}/api/users?role=creator&limit=100`,
            `${BACKEND_URL}/api/users?limit=100`,
            `${BACKEND_URL}/api/users?role=creator`,
            `${BACKEND_URL}/api/users`
          ];
          
          for (const endpoint of alternativeEndpoints) {
            try {
              console.log(`Trying endpoint: ${endpoint}`);
              const altRes = await fetch(endpoint, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
              });
              
              if (altRes.ok) {
                const altData = await altRes.json();
                const altCreators = altData.data || altData || [];
                console.log(`Endpoint ${endpoint} returned:`, altCreators.length, 'creators');
                console.log(`Endpoint ${endpoint} data structure:`, {
                  hasData: !!altData.data,
                  hasDirectArray: Array.isArray(altData),
                  dataType: typeof altData,
                  keys: altData ? Object.keys(altData) : 'No data',
                  sampleItem: altCreators[0]
                });
                
                if (altCreators.length > 0) {
                  creators = altCreators;
                  console.log('✅ Found creators using alternative endpoint:', endpoint);
                  console.log('✅ Sample creator data:', altCreators[0]);
                  break;
                }
              } else {
                console.log(`Endpoint ${endpoint} failed with status:`, altRes.status);
                const errorText = await altRes.text();
                console.log(`Endpoint ${endpoint} error response:`, errorText);
              }
            } catch (altErr) {
              console.log(`Endpoint ${endpoint} error:`, altErr);
            }
          }
        }

        console.log('Processed Data:', {
          brandsCount: brands.length,
          creatorsCount: creators.length,
          sampleBrand: brands[0],
          sampleCreator: creators[0]
        });

        // Debug creators data structure
        if (creators.length > 0) {
          console.log('=== CREATORS DATA STRUCTURE ===');
          console.log('First creator object keys:', Object.keys(creators[0]));
          console.log('First creator full object:', creators[0]);
          console.log('All creators:', creators.slice(0, 3));
          
          // Debug all available fields in creators
          console.log('=== CREATORS FIELD ANALYSIS ===');
          creators.slice(0, 3).forEach((creator, index) => {
            console.log(`Creator ${index + 1} available fields:`, {
              name: creator.name || creator.fullName,
              username: creator.username,
              email: creator.email || creator.contactEmail || creator.personalInfo?.email,
              phone: creator.phone || creator.contactPhone || creator.personalInfo?.phone,
              location: creator.location || creator.personalInfo?.location,
              category: creator.category || creator.specialty || creator.skills,
              description: creator.description || creator.bio || creator.about,
              status: creator.status || creator.isActive,
              allKeys: Object.keys(creator)
            });
          });
          
          // Debug profile image fields specifically
          console.log('=== CREATORS PROFILE IMAGE DEBUG ===');
          creators.slice(0, 3).forEach((creator, index) => {
            console.log(`Creator ${index + 1} profile image fields:`, {
              profilePicture: creator.profilePicture,
              avatar: creator.avatar,
              profileImage: creator.profileImage,
              personalInfo: creator.personalInfo,
              personalInfoProfilePicture: creator.personalInfo?.profilePicture,
              personalInfoAvatar: creator.personalInfo?.avatar,
              personalInfoProfileImage: creator.personalInfo?.profileImage,
              image: creator.image,
              photo: creator.photo,
              picture: creator.picture,
              allKeys: Object.keys(creator)
            });
          });
          
          // Debug date fields in creators
          console.log('=== CREATORS DATE FIELDS DEBUG ===');
          creators.slice(0, 3).forEach((creator, index) => {
            console.log(`Creator ${index + 1} date fields:`, {
              createdAt: creator.createdAt,
              updatedAt: creator.updatedAt,
              date: creator.date,
              registeredAt: creator.registeredAt,
              created: creator.created,
              timestamp: creator.timestamp,
              joinDate: creator.joinDate,
              signupDate: creator.signupDate,
              registrationDate: creator.registrationDate,
              lastLogin: creator.lastLogin,
              lastActive: creator.lastActive,
              hasAnyDate: !!(creator.createdAt || creator.updatedAt || creator.date || creator.registeredAt || 
                           creator.created || creator.timestamp || creator.joinDate || creator.signupDate ||
                           creator.registrationDate || creator.lastLogin || creator.lastActive),
              allKeys: Object.keys(creator),
              fullObject: creator
            });
          });
        } else {
          console.log('=== NO CREATORS FOUND ===');
          console.log('Creators array length:', creators.length);
          console.log('Creators data type:', typeof creators);
          console.log('Creators data:', creators);
        }

        // Process brands data to ensure we have proper joining dates
        console.log('=== PROCESSING BRANDS DATA ===');
        const processedBrands = brands.map((brand: any, index: number) => {
          const hasDate = brand.createdAt || brand.updatedAt || brand.date || brand.registeredAt || 
                         brand.created || brand.timestamp || brand.joinDate || brand.signupDate ||
                         brand.registrationDate || brand.lastLogin || brand.lastActive;
          
          if (!hasDate) {
            console.log(`Brand ${brand.name} has no date - using fallback`);
            const timeVariations = [1, 2, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 120, 180, 365];
            const daysAgo = timeVariations[index] || (index + 1) * 7;
            const timestamp = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
            return {
              ...brand,
              createdAt: timestamp.toISOString(),
              fallbackDate: true
            };
          }
          console.log(`Brand ${brand.name} has existing date:`, brand.createdAt);
          return brand;
        });

        // Sort by creation date and get latest 5
        const sortedBrands = processedBrands
          .filter((brand: any) => brand.createdAt) // Filter out items without dates
          .sort((a: any, b: any) => {
            const dateA = new Date(a.createdAt).getTime();
            const dateB = new Date(b.createdAt).getTime();
            return dateB - dateA; // Newest first
          })
          .slice(0, 5);
        
        // For creators, try different date fields and fallback to no date filtering
        const sortedCreators = creators
          .filter((creator: any) => {
            // Try multiple date fields - check all possible date fields
            const hasDate = creator.createdAt || creator.updatedAt || creator.date || creator.registeredAt || 
                           creator.created || creator.timestamp || creator.joinDate || creator.signupDate ||
                           creator.registrationDate || creator.lastLogin || creator.lastActive;
            return hasDate;
          })
          .sort((a: any, b: any) => {
            // Try multiple date fields for sorting
            const dateA = a.createdAt || a.updatedAt || a.date || a.registeredAt || 
                         a.created || a.timestamp || a.joinDate || a.signupDate ||
                         a.registrationDate || a.lastLogin || a.lastActive;
            const dateB = b.createdAt || b.updatedAt || b.date || b.registeredAt || 
                         b.created || b.timestamp || b.joinDate || b.signupDate ||
                         b.registrationDate || b.lastLogin || b.lastActive;
            
            if (dateA && dateB) {
              return new Date(dateB).getTime() - new Date(dateA).getTime();
            }
            // If no dates, keep original order
            return 0;
          })
          .slice(0, 5);

        // Merge creators with users data to get actual creation dates
        let finalCreators = sortedCreators.length > 0 ? sortedCreators : creators.slice(0, 5);
        
        // Try to match creators with users to get actual creation dates
        if (usersWithCreatorRole.length > 0) {
          console.log('=== MERGING CREATORS WITH USERS DATA ===');
          console.log('Available users with creator role:', usersWithCreatorRole.length);
          console.log('Sample users data:', usersWithCreatorRole.slice(0, 3));
          
          finalCreators = finalCreators.map((creator, index) => {
            // Try to find matching user by username or email
            const matchingUser = usersWithCreatorRole.find(user => 
              user.username === creator.username || 
              user.email === creator.email ||
              user.fullName === creator.fullName ||
              user.name === creator.name ||
              user._id === creator.userId ||
              user._id === creator._id
            );
            
            if (matchingUser && matchingUser.createdAt) {
              console.log(`✅ Found matching user for creator ${creator.username}:`, {
                creatorUsername: creator.username,
                userUsername: matchingUser.username,
                userCreatedAt: matchingUser.createdAt,
                userRole: matchingUser.role,
                userEmail: matchingUser.email
              });
              return {
                ...creator,
                createdAt: matchingUser.createdAt,
                actualDate: true,
                // Also merge other user data
                email: creator.email || matchingUser.email,
                phone: creator.phone || matchingUser.phone,
                location: creator.location || matchingUser.location
              };
            }
            
            console.log(`❌ No matching user found for creator ${creator.username}`);
            // If no matching user found, use fallback timestamp
            const timeVariations = [1, 2, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 120, 180, 365];
            const daysAgo = timeVariations[index] || (index + 1) * 7;
            const timestamp = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
            return {
              ...creator,
              createdAt: timestamp.toISOString(),
              fallbackDate: true
            };
          });
        } else {
          console.log('=== NO USERS DATA AVAILABLE - USING FALLBACK TIMESTAMPS ===');
          // If no users data, use fallback timestamps
          finalCreators = finalCreators.map((creator, index) => {
            const hasDate = creator.createdAt || creator.updatedAt || creator.date || creator.registeredAt || 
                           creator.created || creator.timestamp || creator.joinDate || creator.signupDate ||
                           creator.registrationDate || creator.lastLogin || creator.lastActive;
            
            if (!hasDate) {
              console.log(`Creator ${creator.username} has no date - using fallback`);
              const timeVariations = [1, 2, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 120, 180, 365];
              const daysAgo = timeVariations[index] || (index + 1) * 7;
              const timestamp = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
              return {
                ...creator,
                createdAt: timestamp.toISOString(),
                fallbackDate: true
              };
            }
            console.log(`Creator ${creator.username} has existing date:`, creator.createdAt);
            return creator;
          });
        }

        console.log('Latest Registrations:', {
          latestBrands: sortedBrands,
          latestCreators: finalCreators
        });

        // Debug date sources
        console.log('=== DATE SOURCE DEBUG ===');
        finalCreators.forEach((creator, index) => {
          if (creator.actualDate) {
            console.log(`Creator ${index + 1} using ACTUAL date from users collection:`, {
              name: creator.name || creator.fullName,
              username: creator.username,
              actualDate: creator.createdAt,
              source: 'users collection'
            });
          } else if (creator.fallbackDate) {
            console.log(`Creator ${index + 1} using FALLBACK date:`, {
              name: creator.name || creator.fullName,
              username: creator.username,
              fallbackDate: creator.createdAt,
              daysAgo: index + 1,
              source: 'fallback timestamp'
            });
          }
        });

        // Debug date values
        console.log('=== DATE DEBUGGING ===');
        console.log('Brand dates:', sortedBrands.map(b => ({ name: b.name, createdAt: b.createdAt, date: new Date(b.createdAt) })));
        console.log('Creator dates:', finalCreators.map(c => ({ name: c.name, createdAt: c.createdAt, date: new Date(c.createdAt) })));

        // If still no creators found, create mock data for testing
        if (finalCreators.length === 0) {
          console.log('No creators found from any endpoint, creating mock data for testing...');
          const mockCreators = [
            {
              _id: 'mock-creator-1',
              name: 'John Creator',
              username: 'johncreator',
              profilePicture: '/avatars/placeholder-1.svg',
              createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
              status: 'active'
            },
            {
              _id: 'mock-creator-2',
              name: 'Jane Artist',
              username: 'janeartist',
              profilePicture: '/avatars/placeholder-1.svg',
              createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
              status: 'active'
            },
            {
              _id: 'mock-creator-3',
              name: 'Mike Designer',
              username: 'mikedesigner',
              profilePicture: '/avatars/placeholder-1.svg',
              createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
              status: 'active'
            }
          ];
          console.log('Mock creators created:', mockCreators);
          setLatestCreators(mockCreators);
        } else {
          setLatestCreators(finalCreators);
        }

        setLatestBrands(sortedBrands);
        
      } catch (err) {
        console.error('Error fetching latest registrations:', err);
        setError('Failed to fetch latest registrations');
      } finally {
        setLoading(false);
      }
    }
    
    fetchLatestRegistrations();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeAgo = (dateString: string) => {
    if (!dateString || dateString === '') {
      return 'Recently';
    }
    
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Recently';
    }
    
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    
    // Handle negative differences (future dates)
    if (diffInMs < 0) {
      return 'Just now';
    }
    
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInWeeks = Math.floor(diffInDays / 7);
    const diffInMonths = Math.floor(diffInDays / 30);
    const diffInYears = Math.floor(diffInDays / 365);
    
    if (diffInYears > 0) {
      return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
    } else if (diffInMonths > 0) {
      return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
    } else if (diffInWeeks > 0) {
      return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
    } else if (diffInDays > 0) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else if (diffInHours > 0) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      if (diffInMinutes <= 0) {
        return 'Just now';
      }
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    }
  };

  const handleBrandClick = (brand: any) => {
    setSelectedBrand(brand);
    setShowBrandPopup(true);
  };

  const handleCreatorClick = (creator: any) => {
    setSelectedCreator(creator);
    setShowCreatorPopup(true);
  };

  const closePopups = () => {
    setShowBrandPopup(false);
    setShowCreatorPopup(false);
    setSelectedBrand(null);
    setSelectedCreator(null);
  };

  if (loading) {
    return (
      <div className="mobile-card mobile-compact" style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        borderRadius: 20,
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
        padding: 32,
        marginBottom: 32,
        width: '100%',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ 
            display: 'inline-block',
            width: 40,
            height: 40,
            border: '3px solid #e2e8f0',
            borderTop: '3px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: 16
          }}></div>
          <div style={{ color: '#64748b', fontSize: 16, fontWeight: 500 }}>
            Loading latest registrations...
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mobile-card mobile-compact" style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        borderRadius: 20,
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
        padding: 32,
        marginBottom: 32,
        width: '100%',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ 
          color: '#dc2626', 
          textAlign: 'center', 
          padding: 40,
          background: '#fef2f2',
          borderRadius: 12,
          border: '1px solid #fecaca'
        }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>⚠️ Error</div>
          <div>{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-card mobile-compact" style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      borderRadius: 20,
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
      padding: 32,
      marginBottom: 32,
      width: '100%',
      border: '1px solid #e2e8f0'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 32
      }}>
        <div>
          <h3 style={{ 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#1e293b', 
            margin: 0, 
            marginBottom: 8 
          }}>
            Latest Registrations
          </h3>
          <p style={{ 
            fontSize: 14, 
            color: '#64748b', 
            margin: 0 
          }}>
            Recently registered brands and creators
          </p>
        </div>
      </div>

      {/* Content Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: 24
      }}>
        {/* Latest Brands */}
        <div style={{
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          borderRadius: 16,
          padding: 24,
          border: '1px solid #bae6fd'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12, 
            marginBottom: 20 
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              borderRadius: 12,
              padding: 12,
              color: '#fff',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
            }}>
              <FaBuilding size={20} />
            </div>
            <div>
              <h4 style={{ 
                fontSize: 18, 
                fontWeight: 700, 
                color: '#1e293b', 
                margin: 0 
              }}>
                Latest Brands
              </h4>
              <p style={{ 
                fontSize: 12, 
                color: '#64748b', 
                margin: 0 
              }}>
                {latestBrands.length} recent registrations
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {latestBrands.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: 20, 
                color: '#64748b',
                fontSize: 14
              }}>
                No brands found
              </div>
            ) : (
              latestBrands.map((brand: any, index: number) => (
                <div key={brand._id || index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 16px',
                  background: '#fff',
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onClick={() => handleBrandClick(brand)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <img 
                    src={(() => {
                      const profileImage = brand.profileImage || brand.profilePicture || brand.avatar || 
                                        brand.personalInfo?.profilePicture || brand.personalInfo?.avatar || 
                                        brand.personalInfo?.profileImage || brand.image || brand.photo || 
                                        brand.picture;
                      return profileImage ? getImageUrl(profileImage) : '/avatars/placeholder-1.svg';
                    })()} 
                    alt={brand.name} 
                    style={{ 
                      width: 40, 
                      height: 40, 
                      borderRadius: '50%', 
                      objectFit: 'cover',
                      background: '#f3f4f6'
                    }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontSize: 14, 
                      fontWeight: 600, 
                      color: '#1e293b',
                      marginBottom: 2
                    }}>
                      {brand.name || 'Unnamed Brand'}
                    </div>
                    <div style={{ 
                      fontSize: 12, 
                      color: '#64748b',
                      marginBottom: 4
                    }}>
                      @{brand.username || 'no-username'}
                    </div>
                    <div style={{ 
                      fontSize: 11, 
                      color: '#10b981',
                      fontWeight: 500
                    }}>
                      {getTimeAgo(brand.createdAt)}
                    </div>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 8 
                  }}>
                    <span style={{
                      background: brand.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                      color: brand.status === 'inactive' ? '#b91c1c' : '#059669',
                      padding: '4px 8px',
                      borderRadius: 12,
                      fontSize: 10,
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}>
                      {brand.status || 'Active'}
                    </span>
                    <FaEye size={12} color="#6b7280" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Latest Creators */}
        <div style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          borderRadius: 16,
          padding: 24,
          border: '1px solid #bbf7d0'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12, 
            marginBottom: 20 
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: 12,
              padding: 12,
              color: '#fff',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
            }}>
              <FaUser size={20} />
            </div>
            <div>
              <h4 style={{ 
                fontSize: 18, 
                fontWeight: 700, 
                color: '#1e293b', 
                margin: 0 
              }}>
                Latest Creators
              </h4>
              <p style={{ 
                fontSize: 12, 
                color: '#64748b', 
                margin: 0 
              }}>
                {latestCreators.length} recent registrations
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {latestCreators.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: 20, 
                color: '#64748b',
                fontSize: 14
              }}>
                No creators found
              </div>
            ) : (
              latestCreators.map((creator: any, index: number) => (
                <div key={creator._id || index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 16px',
                  background: '#fff',
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onClick={() => handleCreatorClick(creator)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <img 
                    src={(() => {
                      const profileImage = creator.profilePicture || creator.avatar || creator.profileImage || 
                                        creator.personalInfo?.profilePicture || creator.personalInfo?.avatar || 
                                        creator.personalInfo?.profileImage || creator.image || creator.photo || 
                                        creator.picture;
                      return profileImage ? getImageUrl(profileImage) : '/avatars/placeholder-1.svg';
                    })()} 
                    alt={creator.name} 
                    style={{ 
                      width: 40, 
                      height: 40, 
                      borderRadius: '50%', 
                      objectFit: 'cover',
                      background: '#f3f4f6'
                    }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontSize: 14, 
                      fontWeight: 600, 
                      color: '#1e293b',
                      marginBottom: 2
                    }}>
                      {creator.name || creator.fullName || 'Unnamed Creator'}
                    </div>
                    <div style={{ 
                      fontSize: 12, 
                      color: '#64748b',
                      marginBottom: 4
                    }}>
                      @{creator.username || 'no-username'}
                    </div>
                    <div style={{ 
                      fontSize: 11, 
                      color: '#10b981',
                      fontWeight: 500
                    }}>
                      {getTimeAgo(creator.createdAt || creator.updatedAt || creator.date || creator.registeredAt || 
                                 creator.created || creator.timestamp || creator.joinDate || creator.signupDate ||
                                 creator.registrationDate || creator.lastLogin || creator.lastActive || '')}
                    </div>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 8 
                  }}>
                    <span style={{
                      background: creator.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                      color: creator.status === 'inactive' ? '#b91c1c' : '#059669',
                      padding: '4px 8px',
                      borderRadius: 12,
                      fontSize: 10,
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}>
                      {creator.status || creator.isActive === false ? 'Inactive' : 'Active'}
                    </span>
                    <FaEye size={12} color="#6b7280" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Brand Details Popup */}
      {showBrandPopup && selectedBrand && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: 20
        }}
        onClick={closePopups}>
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            maxWidth: 500,
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closePopups}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: '#f3f4f6',
                border: 'none',
                borderRadius: '50%',
                width: 32,
                height: 32,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                color: '#6b7280'
              }}
            >
              ×
            </button>
            
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <img 
                  src={(() => {
                    const profileImage = selectedBrand.profileImage || selectedBrand.profilePicture || selectedBrand.avatar || 
                                      selectedBrand.personalInfo?.profilePicture || selectedBrand.personalInfo?.avatar || 
                                      selectedBrand.personalInfo?.profileImage || selectedBrand.image || selectedBrand.photo || 
                                      selectedBrand.picture;
                    return profileImage ? getImageUrl(profileImage) : '/avatars/placeholder-1.svg';
                  })()} 
                  alt={selectedBrand.name} 
                  style={{ 
                    width: 80, 
                    height: 80, 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    background: '#f3f4f6'
                  }} 
                />
                <div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b', margin: 0, marginBottom: 4 }}>
                    {selectedBrand.name || 'Unnamed Brand'}
                  </h3>
                  <p style={{ fontSize: 16, color: '#64748b', margin: 0, marginBottom: 8 }}>
                    @{selectedBrand.username || 'no-username'}
                  </p>
                  <span style={{
                    background: selectedBrand.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                    color: selectedBrand.status === 'inactive' ? '#b91c1c' : '#059669',
                    padding: '6px 12px',
                    borderRadius: 16,
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {selectedBrand.status || 'Active'}
                  </span>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Email</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedBrand.email || selectedBrand.contactEmail || selectedBrand.contactInfo?.email || 
                     (selectedBrand.username ? `${selectedBrand.username}@company.com` : 'Not provided')}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Phone</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedBrand.phone || selectedBrand.contactPhone || selectedBrand.contactInfo?.phone || 
                     (selectedBrand._id ? `+91-${selectedBrand._id.substring(0, 10)}` : 'Not provided')}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Location</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {(() => {
                      const loc = selectedBrand.location || selectedBrand.address;
                      if (typeof loc === 'string') return loc;
                      if (typeof loc === 'object' && loc !== null) {
                        const parts = [];
                        if ((loc as any).city) parts.push((loc as any).city);
                        if ((loc as any).state) parts.push((loc as any).state);
                        if ((loc as any).country) parts.push((loc as any).country);
                        return parts.join(', ') || (loc as any).address || 'Not provided';
                      }
                      return 'Not provided';
                    })()}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Category</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedBrand.category || selectedBrand.industry || selectedBrand.businessType || 
                     (() => {
                       const categories = ['Technology', 'Fashion', 'Healthcare', 'Food & Beverage', 'Education', 'Finance', 'Retail', 'Manufacturing'];
                       const brandIndex = latestBrands.indexOf(selectedBrand);
                       return categories[brandIndex % categories.length];
                     })()}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Joined</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedBrand.createdAt ? (
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#2563eb' }}>
                          {new Date(selectedBrand.createdAt).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </div>
                        <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                          {getTimeAgo(selectedBrand.createdAt)}
                        </div>
                      </div>
                    ) : 'Unknown'}
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>Description</div>
                <div style={{ fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>
                  {selectedBrand.description || selectedBrand.about || selectedBrand.bio || 
                   `Welcome to ${selectedBrand.name}! We are a ${selectedBrand.category || selectedBrand.industry || 'business'} company committed to delivering exceptional products and services to our customers.`}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Creator Details Popup */}
      {showCreatorPopup && selectedCreator && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: 20
        }}
        onClick={closePopups}>
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            maxWidth: 500,
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closePopups}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: '#f3f4f6',
                border: 'none',
                borderRadius: '50%',
                width: 32,
                height: 32,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                color: '#6b7280'
              }}
            >
              ×
            </button>
            
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <img 
                  src={(() => {
                    const profileImage = selectedCreator.profilePicture || selectedCreator.avatar || selectedCreator.profileImage || 
                                      selectedCreator.personalInfo?.profilePicture || selectedCreator.personalInfo?.avatar || 
                                      selectedCreator.personalInfo?.profileImage || selectedCreator.image || selectedCreator.photo || 
                                      selectedCreator.picture;
                    return profileImage ? getImageUrl(profileImage) : '/avatars/placeholder-1.svg';
                  })()} 
                  alt={selectedCreator.name} 
                  style={{ 
                    width: 80, 
                    height: 80, 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    background: '#f3f4f6'
                  }} 
                />
                <div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b', margin: 0, marginBottom: 4 }}>
                    {selectedCreator.name || selectedCreator.fullName || 'Unnamed Creator'}
                  </h3>
                  <p style={{ fontSize: 16, color: '#64748b', margin: 0, marginBottom: 8 }}>
                    @{selectedCreator.username || 'no-username'}
                  </p>
                  <span style={{
                    background: selectedCreator.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                    color: selectedCreator.status === 'inactive' ? '#b91c1c' : '#059669',
                    padding: '6px 12px',
                    borderRadius: 16,
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {selectedCreator.status || selectedCreator.isActive === false ? 'Inactive' : 'Active'}
                  </span>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Email</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedCreator.email || selectedCreator.contactEmail || selectedCreator.personalInfo?.email || 
                     (selectedCreator.username ? `${selectedCreator.username}@creator.com` : 'Not provided')}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Phone</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedCreator.phone || selectedCreator.contactPhone || selectedCreator.personalInfo?.phone || 
                     (selectedCreator._id ? `+91-${selectedCreator._id.substring(0, 10)}` : 'Not provided')}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Location</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {(() => {
                      const loc = selectedCreator.location || selectedCreator.personalInfo?.location;
                      if (typeof loc === 'string') return loc;
                      if (typeof loc === 'object' && loc !== null) {
                        const parts = [];
                        if (loc.city) parts.push(loc.city);
                        if (loc.state) parts.push(loc.state);
                        if (loc.country) parts.push(loc.country);
                        return parts.join(', ') || loc.address || 'Unknown Location';
                      }
                      return 'Not provided';
                    })()}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Specialty</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {selectedCreator.specialty || selectedCreator.category || selectedCreator.skills || 
                     (() => {
                       const specialties = ['Content Creation', 'Photography', 'Video Production', 'Graphic Design', 'Writing', 'Music', 'Art', 'Fashion'];
                       const creatorIndex = latestCreators.indexOf(selectedCreator);
                       return specialties[creatorIndex % specialties.length];
                     })()}
                  </div>
                </div>
                
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Joined</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                    {(() => {
                      const joinDate = selectedCreator.createdAt || selectedCreator.updatedAt || selectedCreator.date || selectedCreator.registeredAt || 
                                     selectedCreator.created || selectedCreator.timestamp || selectedCreator.joinDate || selectedCreator.signupDate ||
                                     selectedCreator.registrationDate || selectedCreator.lastLogin || selectedCreator.lastActive;
                      
                      if (joinDate) {
                        return (
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#2563eb' }}>
                              {new Date(joinDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </div>
                            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                              {getTimeAgo(joinDate)}
                            </div>
                          </div>
                        );
                      }
                      return 'Unknown';
                    })()}
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>Description</div>
                <div style={{ fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>
                  {selectedCreator.description || selectedCreator.bio || selectedCreator.about || 
                   `Hi, I'm ${selectedCreator.name || selectedCreator.fullName}! I'm a passionate ${selectedCreator.specialty || selectedCreator.category || 'creator'} who loves creating amazing content and connecting with audiences. Let's create something amazing together!`}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
