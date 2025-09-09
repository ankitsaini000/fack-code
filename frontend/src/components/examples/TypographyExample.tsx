import React from 'react';

const TypographyExample: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-display-xl font-display text-gray-900 mb-4">
          Typography System
        </h1>
        <p className="text-body-lg font-body text-gray-600">
          A comprehensive typography system using Inter and Poppins fonts
        </p>
      </div>

      {/* Display Text */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Display Text</h2>
        <div className="space-y-2">
          <h1 className="text-display-2xl font-display text-gray-900">Display 2XL</h1>
          <h1 className="text-display-xl font-display text-gray-900">Display XL</h1>
          <h1 className="text-display-lg font-display text-gray-900">Display Large</h1>
          <h1 className="text-display-md font-display text-gray-900">Display Medium</h1>
          <h1 className="text-display-sm font-display text-gray-900">Display Small</h1>
        </div>
      </section>

      {/* Headings */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Headings</h2>
        <div className="space-y-2">
          <h2 className="text-heading-xl font-heading text-gray-900">Heading XL</h2>
          <h3 className="text-heading-lg font-heading text-gray-900">Heading Large</h3>
          <h4 className="text-heading-md font-heading text-gray-900">Heading Medium</h4>
          <h5 className="text-heading-sm font-heading text-gray-900">Heading Small</h5>
        </div>
      </section>

      {/* Body Text */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Body Text</h2>
        <div className="space-y-2">
          <p className="text-body-xl font-body text-gray-700">Body XL - Large body text for important content</p>
          <p className="text-body-lg font-body text-gray-700">Body Large - Standard large body text</p>
          <p className="text-body-md font-body text-gray-700">Body Medium - Default body text size</p>
          <p className="text-body-sm font-body text-gray-700">Body Small - Smaller body text</p>
          <p className="text-body-xs font-body text-gray-700">Body XS - Extra small body text</p>
        </div>
      </section>

      {/* Brand Text */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Brand Text</h2>
        <div className="space-y-2">
          <p className="text-brand-xl font-brand text-purple-600">Brand XL</p>
          <p className="text-brand-lg font-brand text-purple-600">Brand Large</p>
          <p className="text-brand-md font-brand text-purple-600">Brand Medium</p>
          <p className="text-brand-sm font-brand text-purple-600">Brand Small</p>
        </div>
      </section>

      {/* Special Text */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Special Text</h2>
        <div className="space-y-2">
          <p className="text-caption font-body text-gray-500">Caption text for small descriptions</p>
          <p className="text-overline font-body text-gray-500">OVERLINE TEXT</p>
        </div>
      </section>

      {/* Font Families */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Font Families</h2>
        <div className="space-y-2">
          <p className="text-body-lg font-sans text-gray-700">Sans Serif (Inter) - Default body font</p>
          <p className="text-body-lg font-display text-gray-700">Display (Poppins) - For headings and display text</p>
          <p className="text-body-lg font-heading text-gray-700">Heading (Poppins) - For section headings</p>
          <p className="text-body-lg font-brand text-gray-700">Brand (Poppins) - For brand elements</p>
          <p className="text-body-lg font-serif text-gray-700">Serif (Playfair Display) - For special occasions</p>
          <p className="text-body-lg font-mono text-gray-700">Monospace (JetBrains Mono) - For code</p>
        </div>
      </section>

      {/* Example Card */}
      <section className="space-y-4">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-6">Example Card</h2>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-heading-lg font-heading text-gray-900 mb-2">Creator Profile</h3>
          <p className="text-body-sm font-body text-gray-500 mb-4">@username</p>
          <p className="text-body-md font-body text-gray-700 mb-4">
            This is an example of how the typography system works together in a real component.
            The heading uses Poppins for visual hierarchy, while body text uses Inter for readability.
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-gray-500">Starting from</p>
              <p className="text-brand-lg font-brand text-purple-600">₹5,000</p>
            </div>
            <button className="px-4 py-2 bg-purple-600 text-white text-brand-sm font-brand rounded-lg hover:bg-purple-700 transition-colors">
              View Profile
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TypographyExample;
