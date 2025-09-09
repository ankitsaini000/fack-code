import React from 'react';

const AttractiveTypographyExample: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-8 space-y-12">
      <div className="text-center mb-16">
        <h1 className="text-display-2xl font-display text-gray-900 mb-6">
          Attractive Typography System
        </h1>
        <p className="text-body-xl font-body text-gray-600 max-w-3xl mx-auto">
          A modern, sophisticated typography system featuring carefully selected fonts 
          that create visual hierarchy and enhance user experience.
        </p>
      </div>

      {/* Display Text Showcase */}
      <section className="space-y-8">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-8">Display Text</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h1 className="text-display-2xl font-display text-gray-900">Display 2XL</h1>
            <h1 className="text-display-xl font-display text-gray-900">Display XL</h1>
            <h1 className="text-display-lg font-display text-gray-900">Display Large</h1>
            <h1 className="text-display-md font-display text-gray-900">Display Medium</h1>
            <h1 className="text-display-sm font-display text-gray-900">Display Small</h1>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
            <h1 className="text-display-xl font-display text-gradient-primary mb-4">
              Gradient Text
            </h1>
            <p className="text-body-lg font-body text-gray-700">
              Perfect for hero sections and eye-catching headlines
            </p>
          </div>
        </div>
      </section>

      {/* Font Family Showcase */}
      <section className="space-y-8">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-8">Font Families</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-heading text-gray-900 mb-3">Space Grotesk</h3>
            <p className="text-body-md font-heading text-gray-700 mb-2">
              Modern, geometric, and clean
            </p>
            <p className="text-body-sm font-heading text-gray-600">
              Perfect for headings and modern interfaces
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-display text-gray-900 mb-3">Outfit</h3>
            <p className="text-body-md font-display text-gray-700 mb-2">
              Bold, attractive, and impactful
            </p>
            <p className="text-body-sm font-display text-gray-600">
              Great for display text and brand elements
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-body text-gray-900 mb-3">Plus Jakarta Sans</h3>
            <p className="text-body-md font-body text-gray-700 mb-2">
              Friendly, readable, and approachable
            </p>
            <p className="text-body-sm font-body text-gray-600">
              Ideal for body text and UI elements
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-elegant text-gray-900 mb-3">DM Sans</h3>
            <p className="text-body-md font-elegant text-gray-700 mb-2">
              Sophisticated and refined
            </p>
            <p className="text-body-sm font-elegant text-gray-600">
              Perfect for elegant content and special sections
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-serif text-gray-900 mb-3">Playfair Display</h3>
            <p className="text-body-md font-serif text-gray-700 mb-2">
              Elegant and decorative
            </p>
            <p className="text-body-sm font-serif text-gray-600">
              Use sparingly for special occasions
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-heading-lg font-mono text-gray-900 mb-3">JetBrains Mono</h3>
            <p className="text-body-md font-mono text-gray-700 mb-2">
              Technical and clear
            </p>
            <p className="text-body-sm font-mono text-gray-600">
              Perfect for code and technical content
            </p>
          </div>
        </div>
      </section>

      {/* Typography Styles Showcase */}
      <section className="space-y-8">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-8">Typography Styles</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-heading-lg font-heading text-gray-900 mb-3">Headings</h3>
              <div className="space-y-2">
                <h1 className="text-heading-xl font-heading text-gray-900">Heading XL</h1>
                <h2 className="text-heading-lg font-heading text-gray-800">Heading Large</h2>
                <h3 className="text-heading-md font-heading text-gray-800">Heading Medium</h3>
                <h4 className="text-heading-sm font-heading text-gray-700">Heading Small</h4>
              </div>
            </div>
            
            <div>
              <h3 className="text-heading-lg font-heading text-gray-900 mb-3">Body Text</h3>
              <div className="space-y-2">
                <p className="text-body-xl font-body text-gray-700">Body XL - Large body text</p>
                <p className="text-body-lg font-body text-gray-700">Body Large - Standard large text</p>
                <p className="text-body-md font-body text-gray-700">Body Medium - Default body text</p>
                <p className="text-body-sm font-body text-gray-600">Body Small - Smaller body text</p>
                <p className="text-body-xs font-body text-gray-600">Body XS - Extra small text</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-heading-lg font-heading text-gray-900 mb-3">Special Styles</h3>
              <div className="space-y-3">
                <p className="text-elegant-lg font-elegant text-gray-700">Elegant Large - Sophisticated content</p>
                <p className="text-modern-lg font-modern text-gray-700">Modern Large - Clean and contemporary</p>
                <p className="text-friendly-lg font-friendly text-gray-700">Friendly Large - Warm and approachable</p>
                <p className="text-brand-lg font-brand text-purple-600">Brand Large - Bold and impactful</p>
                <p className="text-caption text-gray-500">Caption text for small descriptions</p>
                <p className="text-overline text-gray-500">OVERLINE TEXT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-world Example */}
      <section className="space-y-8">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-8">Real-world Example</h2>
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white">
            <h1 className="text-display-lg font-display mb-4">Creator Marketplace</h1>
            <p className="text-body-lg font-body opacity-90">
              Connect with the best creators and grow your brand
            </p>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-heading-lg font-heading text-gray-900 mb-4">Featured Creators</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full"></div>
                    <div>
                      <h3 className="text-heading-md font-heading text-gray-900">Sarah Johnson</h3>
                      <p className="text-body-sm font-body text-gray-600">@sarahj_creator</p>
                      <p className="text-elegant-sm font-elegant text-gray-700">Fashion & Lifestyle</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full"></div>
                    <div>
                      <h3 className="text-heading-md font-heading text-gray-900">Mike Chen</h3>
                      <p className="text-body-sm font-body text-gray-600">@mikechen_tech</p>
                      <p className="text-elegant-sm font-elegant text-gray-700">Technology & Gadgets</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-heading-lg font-heading text-gray-900 mb-4">Why Choose Us?</h2>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <p className="text-body-md font-body text-gray-700">
                      <span className="text-brand-md font-brand text-purple-600">Verified creators</span> with proven track records
                    </p>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <p className="text-body-md font-body text-gray-700">
                      <span className="text-modern-md font-modern text-blue-600">Smart matching</span> algorithm for perfect partnerships
                    </p>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <p className="text-body-md font-body text-gray-700">
                      <span className="text-friendly-md font-friendly text-green-600">24/7 support</span> for all your needs
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-brand-md font-brand rounded-lg hover:shadow-lg transition-all duration-300">
                    Get Started Today
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color Combinations */}
      <section className="space-y-8">
        <h2 className="text-heading-xl font-heading text-gray-800 mb-8">Color Combinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-6 rounded-xl text-white">
            <h3 className="text-heading-lg font-heading mb-3">Purple Theme</h3>
            <p className="text-body-md font-body opacity-90">
              Perfect for premium and luxury brands
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-xl text-white">
            <h3 className="text-heading-lg font-heading mb-3">Blue Theme</h3>
            <p className="text-body-md font-body opacity-90">
              Great for tech and professional services
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-6 rounded-xl text-white">
            <h3 className="text-heading-lg font-heading mb-3">Green Theme</h3>
            <p className="text-body-md font-body opacity-90">
              Ideal for eco-friendly and health brands
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AttractiveTypographyExample;
