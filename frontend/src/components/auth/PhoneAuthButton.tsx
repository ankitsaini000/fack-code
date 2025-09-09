'use client';

import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import PhoneAuthModal from '../modals/PhoneAuthModal';

interface PhoneAuthButtonProps {
  mode?: 'login' | 'signup' | 'link';
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
  onSuccess?: (phoneNumber: string) => void;
}

const PhoneAuthButton: React.FC<PhoneAuthButtonProps> = ({
  mode = 'login',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  onSuccess
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSuccess = (phoneNumber: string) => {
    onSuccess?.(phoneNumber);
    setIsModalOpen(false);
  };

  const getButtonClasses = () => {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:ring-2 focus:ring-offset-2';
    
    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg'
    };
    
    const variantClasses = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
      outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500'
    };
    
    return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  };

  const getButtonText = (): string => {
    if (children) return children as string;
    
    switch (mode) {
      case 'login':
        return 'Sign in with Phone';
      case 'signup':
        return 'Sign up with Phone';
      case 'link':
        return 'Link Phone Number';
      default:
        return 'Phone Authentication';
    }
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={getButtonClasses()}
      >
        <Phone className="w-4 h-4 mr-2" />
        {getButtonText()}
      </button>

      <PhoneAuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
        mode={mode}
        title={getButtonText()}
      />
    </>
  );
};

export default PhoneAuthButton;
