"use client";

import { demoInfluencerImages } from "../../lib/demoImages";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    content:
      "Working with this platform has transformed my career as a creator. The opportunities and connections are invaluable.",
    author: "Sarah Johnson",
    role: "Fashion Influencer",
    avatar: demoInfluencerImages[0],
  },
  {
    content:
      "The platform's tools and analytics have helped me grow my audience significantly. Highly recommended!",
    author: "Michael Chen",
    role: "Tech Reviewer",
    avatar: demoInfluencerImages[4],
  },
  {
    content:
      "The support team is amazing, and the brand collaborations have been perfect matches for my content.",
    author: "Emma Wilson",
    role: "Lifestyle Creator",
    avatar: demoInfluencerImages[2],
  },
];

export const Testimonials = () => {
  return (
    <section className="relative overflow-hidden py-6 md:py-10 bg-gradient-to-br from-gray-50 via-white to-purple-50/30">
      {/* Enhanced decorative background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-20 h-72 w-72 md:h-96 md:w-96 rounded-full bg-gradient-to-br from-purple-300/30 to-pink-300/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 md:h-96 md:w-96 rounded-full bg-gradient-to-br from-indigo-300/30 to-purple-300/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-64 w-64 md:h-80 md:w-80 rounded-full bg-gradient-to-br from-fuchsia-200/20 to-purple-200/20 blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        {/* Compact Header */}
        <div className="text-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/70 bg-white/80 px-3 py-1.5 text-xs font-semibold text-purple-700 backdrop-blur-sm shadow-sm mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
            Testimonials
          </div>
          <h2 className="text-heading-lg md:text-display-sm font-display tracking-tight text-gray-900 mb-2">
            What Creators Say
          </h2>
          <div className="mx-auto h-0.5 w-16 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 mb-3" />
          <p className="text-body-sm font-body text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Real stories from creators who grew faster with better brand matches and tools
          </p>
        </div>

        {/* Compact Mobile slider */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={12}
            slidesPerView={1}
            pagination={{ 
              clickable: true,
              bulletClass: 'swiper-pagination-bullet !bg-purple-200 !opacity-50',
              bulletActiveClass: 'swiper-pagination-bullet-active !bg-gradient-to-r !from-purple-500 !to-pink-500 !opacity-100'
            }}
            className="testimonials-mobile-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={`${testimonial.author}-m-${index}`}>
                <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/15 via-fuchsia-500/15 to-indigo-500/15 border border-purple-100/50 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="relative rounded-2xl bg-white/95 backdrop-blur-sm p-4 h-full">
                    <div className="absolute -top-3 left-4 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 shadow-md ring-2 ring-white">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.456-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current drop-shadow-sm" />
                      ))}
                    </div>
                    <p className="text-body-sm font-body text-gray-700 leading-relaxed mb-4">{testimonial.content}</p>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={testimonial.avatar} alt={testimonial.author} className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-100 shadow-sm" />
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border border-white flex items-center justify-center">
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{testimonial.author}</h4>
                        <p className="text-xs text-gray-600 font-medium">{testimonial.role}</p>
                        <span className="inline-block text-[10px] px-1.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100 mt-0.5">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Compact Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.author}-d-${index}`}
              className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/15 via-fuchsia-500/15 to-indigo-500/15 border border-purple-100/50 shadow-md hover:shadow-lg transition-all duration-300 animate-fadeInUp hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative rounded-2xl bg-white/95 backdrop-blur-sm p-5 md:p-6 h-full transition-all duration-300 group-hover:bg-white">
                <div className="absolute -top-3 left-5 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 shadow-md ring-2 ring-white group-hover:scale-105 transition-transform duration-300">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.456-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1 text-yellow-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current drop-shadow-sm group-hover:scale-105 transition-transform duration-300" style={{ transitionDelay: `${i * 0.03}s` }} />
                  ))}
                </div>
                <p className="text-body-sm font-body text-gray-700 leading-relaxed mb-4 group-hover:text-gray-800 transition-colors duration-300">
                  {testimonial.content}
                </p>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={testimonial.avatar} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-100 shadow-sm group-hover:ring-purple-200 transition-all duration-300" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border border-white flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base group-hover:text-purple-900 transition-colors duration-300">{testimonial.author}</h4>
                    <p className="text-xs text-gray-600 font-medium mb-1">{testimonial.role}</p>
                    <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-100 font-medium">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
