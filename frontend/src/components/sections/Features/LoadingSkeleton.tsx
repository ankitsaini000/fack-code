"use client";

export const CreatorLoadingSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-white rounded-xl border border-gray-200 p-4 h-full">
        {/* Avatar and header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
        
        {/* Description */}
        <div className="space-y-2 mb-4">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6"></div>
        </div>
        
        {/* Category tags */}
        <div className="flex gap-2 mb-4">
          <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          <div className="h-6 bg-gray-200 rounded-full w-20"></div>
        </div>
        
        {/* Rating and price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-8"></div>
          </div>
          <div className="h-4 bg-gray-200 rounded w-12"></div>
        </div>
      </div>
    </div>
  );
};

export const FeaturesLoadingSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="bg-white rounded-2xl border border-gray-200 p-6 h-full min-h-[240px]">
            {/* Icon */}
            <div className="h-12 w-12 bg-gray-200 rounded-xl mb-4"></div>
            
            {/* Title */}
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
            
            {/* Description */}
            <div className="space-y-2 mb-4">
              <div className="h-3 bg-gray-200 rounded w-full"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              <div className="h-3 bg-gray-200 rounded w-4/6"></div>
            </div>
            
            {/* Learn more link */}
            <div className="h-4 bg-gray-200 rounded w-20 mt-auto"></div>
          </div>
        ))}
      </div>
    </div>
  );
};
