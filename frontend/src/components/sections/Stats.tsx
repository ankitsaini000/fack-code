"use client";

import { stats } from "../../lib/data";
import { Users, Building2, HeadsetIcon } from "lucide-react";

export const Stats = () => {
  return (
    <section className="relative overflow-hidden py-8 md:py-10 bg-gray-50">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 opacity-80"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="hidden md:block absolute top-10 right-5 w-48 h-48 bg-gray-300 rounded-full mix-blend-multiply blur-3xl opacity-15"></div>
        <div className="hidden md:block absolute bottom-10 left-5 w-48 h-48 bg-gray-400 rounded-full mix-blend-multiply blur-3xl opacity-15"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-6 md:mb-8 animate-fadeInUp">
          <h2 className="text-heading-lg md:text-heading-xl font-heading bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-1 md:mb-2">
            Trusted by Creators & Brands
          </h2>
          <p className="text-body-sm font-body text-gray-600">
            Join thousands of successful collaborations happening on our platform
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 text-center">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card rounded-lg md:rounded-xl p-3 md:p-5 border border-white/60 bg-white/60 backdrop-blur-sm animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mx-auto mb-1 md:mb-2 h-5 w-5 md:h-7 md:w-7 rounded-lg bg-purple-50 text-purple-600 grid place-items-center">
                {stat.label.includes("Influencers") && <Users className="h-3 w-3 md:h-4 md:w-4" />}
                {stat.label.includes("Brands") && <Building2 className="h-3 w-3 md:h-4 md:w-4" />}
                {stat.label.includes("Support") && <HeadsetIcon className="h-3 w-3 md:h-4 md:w-4" />}
              </div>
              <p className="text-heading-lg md:text-display-sm font-display bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                {stat.value}
              </p>
              <p className="mt-1 text-caption font-body text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
