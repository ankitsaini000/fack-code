"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCategories } from "../../services/api";

type Category = { name?: string; title?: string };

const emojiMap: Record<string, string> = {
  "Fashion & Beauty": "👚",
  "Health & Fitness": "💪",
  Lifestyle: "😊",
  Travel: "✈️",
  "Food & Beverage": "🍔",
  "Technology & Gadgets": "💻",
  Gaming: "🎮",
  Education: "📚",
  "Finance & Business": "💼",
  Entertainment: "🎬",
  "Parenting & Family": "👨‍👩‍👧‍👦",
  Automobile: "🚗",
  "Art & Creativity": "🎨",
  "Home & Gardening": "🏡",
  "Pets & Animals": "🐾",
  "Motivation & Spirituality": "🧘",
  Books: "📖",
  "Books & Literature": "📚",
  "Events & Festivals": "🎉",
  "Environment & Social Causes": "🌱",
  Others: "🔗",
};

const getEmojiFor = (label: string): string => emojiMap[label] || "❓";

export default function MobileQuickActions() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  
  const categoriesPerPage = 8; // 4 columns × 2 rows
  const totalPages = Math.ceil(categories.length / categoriesPerPage);
  const startIndex = currentPage * categoriesPerPage;
  const endIndex = startIndex + categoriesPerPage;
  const currentCategories = categories.slice(startIndex, endIndex);
  
  const handlePrev = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };
  
  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const cats = await getCategories();
        console.log('🔍 MobileQuickActions - Fetched categories:', cats);
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (e: any) {
        setError("Failed to load categories");
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="lg:hidden px-3 py-4" style={{backgroundColor: '#fce7f3'}}>
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">Quick Categories</h2>
            <p className="text-[10px] text-gray-500">Browse all categories ({categories.length} total)</p>
          </div>
          
          {/* Navigation buttons in header */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={currentPage === 0}
                className={`p-1.5 rounded-full border transition-colors ${
                  currentPage === 0 
                    ? 'bg-white/50 border-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-purple-200'
                }`}
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
              
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages - 1}
                className={`p-1.5 rounded-full border transition-colors ${
                  currentPage === totalPages - 1 
                    ? 'bg-white/50 border-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-purple-200'
                }`}
              >
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 grid-rows-2 overflow-hidden transition-opacity duration-200">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-1 rounded-lg border border-purple-200/50 bg-white/80 py-2 shadow-sm">
                <div className="rounded-full bg-gradient-to-br from-purple-100 to-pink-100 p-1.5 w-8 h-8 flex items-center justify-center animate-pulse" />
                <span className="h-3 w-10 bg-gray-100 rounded animate-pulse" />
              </div>
            ))
          : error
          ? (
              <div className="col-span-4 text-center text-sm text-red-500 bg-red-50 p-3 rounded-xl">{error}</div>
            )
          : (currentCategories.map((cat) => {
              const label = (cat.name || cat.title || "").toString();
              const href = `/categories/${encodeURIComponent(label)}`;
              return (
                <button
                  key={`${label}-${currentPage}`}
                  onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
                  className="flex flex-col items-center justify-center gap-1 rounded-lg border border-purple-200/50 bg-white/80 py-2 active:scale-[0.98] transition-all duration-200 hover:shadow-md hover:border-purple-300/70"
                >
                  <div className="rounded-full bg-gradient-to-br from-purple-50 to-pink-50 p-1.5 w-8 h-8 flex items-center justify-center border border-purple-200/70">
                    <span className="text-base leading-none flex items-center justify-center">{getEmojiFor(label)}</span>
                  </div>
                  <span className="text-[9px] text-gray-700 text-center line-clamp-1 font-medium">{label}</span>
                </button>
              );
            }))}
      </div>
    </section>
  );
}
