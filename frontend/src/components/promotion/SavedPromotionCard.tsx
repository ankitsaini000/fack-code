import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Bookmark, 
  DollarSign, 
  Calendar, 
  Tag, 
  Globe, 
  Hash,
  BadgeCheck,
  Shield,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { SavedPromotion } from '../../services/savedPromotionService';
import { useSavedPromotionStore } from '../../store/savedPromotionStore';

interface SavedPromotionCardProps {
  promotion: SavedPromotion;
}

export const SavedPromotionCard: React.FC<SavedPromotionCardProps> = ({ promotion }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { unsavePromotion } = useSavedPromotionStore();

  const handleUnsave = async () => {
    await unsavePromotion(promotion._id);
  };

  return (
    <div 
      className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition duration-200 ${
        isHovered ? 'shadow-md transform -translate-y-1' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Promotion Card Header with Brand Info */}
      <div className="p-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
            {promotion.brandId?.avatar ? (
              <Image 
                src={promotion.brandId.avatar}
                alt={promotion.brandId?.username || 'Brand'}
                width={40}
                height={40}
                className="object-cover w-full h-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://via.placeholder.com/40x40?text=B";
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-600 font-medium">
                {(promotion.brandId?.username || 'B').charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="ml-3">
            <h3 className="font-medium text-gray-900">
              {promotion.brandId?.username || 'Brand'}
            </h3>
            <div className="flex items-center text-xs text-gray-500">
              <Calendar className="w-3 h-3 mr-1" />
              <span>Posted {new Date(promotion.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {promotion.brandId?.verified && (
            <div className="bg-blue-50 p-1 rounded-full" title="Verified Brand">
              <BadgeCheck className="w-4 h-4 text-blue-600" />
            </div>
          )}
        </div>
      </div>
      
      {/* Promotion Content */}
      <div className="p-5">
        <div className="mb-3">
          <h2 className="font-semibold text-lg text-gray-900 leading-tight">
            {promotion.title}
          </h2>
        </div>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {promotion.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {promotion.tags && promotion.tags.map((tag: string, index: number) => (
            <span 
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
            >
              <Hash className="w-3 h-3 mr-0.5" />
              {tag}
            </span>
          ))}
        </div>
        
        {/* Details */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <DollarSign className="w-3.5 h-3.5 mr-1 text-green-600" />
              Budget
            </div>
            <div className="font-medium text-sm text-gray-900">
              {promotion.budget}
            </div>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <Calendar className="w-3.5 h-3.5 mr-1 text-blue-600" />
              Deadline
            </div>
            <div className="font-medium text-sm text-gray-900">
              {new Date(promotion.deadline).toLocaleDateString()}
            </div>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <Globe className="w-3.5 h-3.5 mr-1 text-purple-600" />
              Platform
            </div>
            <div className="font-medium text-sm text-gray-900">
              {promotion.platform}
            </div>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center text-xs text-gray-500 mb-1">
              <Tag className="w-3.5 h-3.5 mr-1 text-amber-600" />
              Category
            </div>
            <div className="font-medium text-sm text-gray-900">
              {Array.isArray(promotion.category) ? promotion.category[0] : promotion.category}
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={handleUnsave}
            className="flex items-center text-xs px-2 py-0.5 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
          >
            <Bookmark className="w-3 h-3 mr-1" />
            Remove
          </button>
          
          <div className="flex gap-2">
            <Link
              href={`/promotion/${promotion._id}`}
              className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-2 py-0.5 rounded-md text-xs font-medium transition-colors"
            >
              View Details
            </Link>
            
            <Link
              href={`/promotion/${promotion._id}/apply`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded-md text-xs font-medium transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
