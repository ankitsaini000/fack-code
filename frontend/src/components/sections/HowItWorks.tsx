"use client";

import { useState } from "react";
import { ChevronRight, Award, Users } from "lucide-react";
import { demoProcessImages } from "../../lib/demoImages";

export const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<"influencer" | "brand">(
    "influencer"
  );

  const influencerSteps = [
    {
      title: "Create Your Profile",
      description:
        "Sign up and build a compelling profile showcasing your work, audience demographics, and engagement metrics.",
      image: demoProcessImages.influencer[0],
    },
    {
      title: "Get Discovered",
      description:
        "Brands will find you through our search system or you can apply to open campaign opportunities.",
      image: demoProcessImages.influencer[1],
    },
    {
      title: "Collaborate on Campaigns",
      description:
        "Accept proposals from brands, negotiate terms, and agree on deliverables.",
      image: demoProcessImages.influencer[2],
    },
    {
      title: "Get Paid Securely",
      description:
        "Complete your content deliverables and receive payment through our secure platform.",
      image: demoProcessImages.influencer[3],
    },
  ];

  const brandSteps = [
    {
      title: "Define Your Campaign",
      description:
        "Create detailed campaign briefs with your goals, target audience, and budget.",
      image: demoProcessImages.brand[0],
    },
    {
      title: "Find Perfect Matches",
      description:
        "Search for influencers based on niche, audience demographics, engagement rates, and more.",
      image: demoProcessImages.brand[1],
    },
    {
      title: "Manage Collaborations",
      description:
        "Send proposals, negotiate terms, and track all your campaign collaborations in one place.",
      image: demoProcessImages.brand[2],
    },
    {
      title: "Measure Results",
      description:
        "Track campaign performance with detailed analytics and ROI metrics.",
      image: demoProcessImages.brand[3],
    },
  ];

  return (
    <section className="py-4 md:py-8 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-4 md:mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/70 bg-white/70 px-2.5 py-0.5 text-xs font-medium text-purple-700 backdrop-blur mb-2">
            <span className="h-1 w-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600" />
            Simple Process
          </div>
          <h2 className="text-heading-md md:text-heading-xl font-heading tracking-tight text-gray-900 mb-1.5">
            How it works
          </h2>
          <div className="mx-auto h-0.5 w-12 md:w-16 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 mb-2" />
          <p className="text-body-sm font-body text-gray-600 max-w-2xl mx-auto">
            A simple, step-by-step flow for influencers and brands to start and succeed.
          </p>

          {/* Tabs */}
          <div className="flex justify-center mt-4 md:mt-6">
            <div className="inline-flex items-center rounded-lg md:rounded-xl bg-gray-100/70 p-0.5 md:p-1 shadow-sm">
              <button
                onClick={() => setActiveTab("influencer")}
                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                  activeTab === "influencer" 
                    ? "bg-white text-purple-700 shadow-sm ring-1 ring-purple-100" 
                    : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                }`}
                aria-pressed={activeTab === "influencer"}
              >
                For Influencers
              </button>
              <button
                onClick={() => setActiveTab("brand")}
                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                  activeTab === "brand" 
                    ? "bg-white text-purple-700 shadow-sm ring-1 ring-purple-100" 
                    : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                }`}
                aria-pressed={activeTab === "brand"}
              >
                For Brands
              </button>
            </div>
          </div>
        </div>

        {/* Vertical timeline */}
        <div className="relative">
          <div className="absolute left-[20px] md:left-[24px] top-0 bottom-0 w-px bg-gradient-to-b from-purple-200 via-pink-200 to-indigo-200" />

          <div className="space-y-4 md:space-y-8">
            {(activeTab === "influencer" ? influencerSteps : brandSteps).map((step, index, arr) => (
              <div key={index} className="relative grid grid-cols-[32px_1fr] md:grid-cols-[48px_1fr] gap-2.5 md:gap-5">
                {/* Marker */}
                <div className="relative flex items-start justify-center">
                  <div className="z-10 grid h-8 w-8 md:h-10 md:w-10 place-items-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs md:text-sm font-bold shadow-lg ring-2 ring-white">
                    {index + 1}
                  </div>
                </div>

                {/* Card */}
                <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/20 via-fuchsia-500/20 to-indigo-500/20 border border-purple-100/80 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative rounded-xl md:rounded-2xl bg-white p-3 md:p-5">
                    <div className="md:flex md:items-center md:gap-5">
                      <div className="relative">
                        <img src={step.image} alt={step.title} className="w-full md:w-48 h-24 md:h-32 object-cover rounded-lg md:rounded-xl mb-2 md:mb-0 shadow-md" />
                        <div className="absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-body-lg md:text-heading-md font-heading text-gray-900 mb-1.5">{step.title}</h3>
                        <p className="text-body-sm font-body text-gray-600 leading-relaxed mb-2">{step.description}</p>

                        {index === (activeTab === "influencer" ? influencerSteps.length - 1 : brandSteps.length - 1) && (
                          <div className="pt-1">
                            <a
                              href={activeTab === "influencer" ? "/register?type=creator" : "/register?type=brand"}
                              className="inline-flex items-center rounded-md md:rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold shadow-md hover:shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                            >
                              {activeTab === "influencer" ? "Get started" : "Launch your campaign"}
                              <ChevronRight className="ml-1.5 md:ml-2 h-3 w-3 md:h-4 md:w-4" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
