"use client";
import React, { useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Heart, Star, MessageSquare, ArrowRight } from "lucide-react";
import { Book, books, Author, authors } from "../data/books";

interface BrowseViewProps {
  onSelectBook: (book: Book) => void;
  onSelectAuthor: (author: Author) => void;
  likedBooks: Book[];
  onToggleLike: (book: Book) => void;
  onAddToCart: (book: Book) => void;
  searchQuery: string;
  categoryFilter: string | null;
  onSelectCategory: (category: string | null) => void;
}

// Reliable ISBN-based book cover images from Open Library
const bookCoverImages: Record<string, string> = {
  // Crime Fiction
  "death-before-breakfast": "https://covers.openlibrary.org/b/id/8739161-L.jpg",
  "cuckoos-calling": "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  "silkworm": "https://covers.openlibrary.org/b/id/10710461-L.jpg",
  "gone-girl": "https://covers.openlibrary.org/b/id/8231490-L.jpg",
  "girl-with-dragon-tattoo": "https://covers.openlibrary.org/b/id/8739060-L.jpg",
  "mystery-nile": "https://covers.openlibrary.org/b/id/8371591-L.jpg",
  // Non Fiction
  "sapiens": "https://covers.openlibrary.org/b/id/8091688-L.jpg",
  "educated": "https://covers.openlibrary.org/b/id/9253216-L.jpg",
  "becoming": "https://covers.openlibrary.org/b/id/8940558-L.jpg",
  "brief-answers-questions": "https://covers.openlibrary.org/b/id/8228960-L.jpg",
  "the-body": "https://covers.openlibrary.org/b/id/9285394-L.jpg",
  // Academics
  "brief-history-of-time": "https://covers.openlibrary.org/b/id/8228743-L.jpg",
  "thinking-fast-slow": "https://covers.openlibrary.org/b/id/8384681-L.jpg",
  "origin-species": "https://covers.openlibrary.org/b/id/8739050-L.jpg",
  "republic-plato": "https://covers.openlibrary.org/b/id/8739045-L.jpg",
  "cosmos-sagan": "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=420&fit=crop&crop=center",
  // Business
  "the-psychology-of-money": "https://covers.openlibrary.org/b/id/10519667-L.jpg",
  "the-richest-man-in-babylon": "https://covers.openlibrary.org/b/id/8231484-L.jpg",
  "zero-to-one": "https://covers.openlibrary.org/b/id/8372489-L.jpg",
  "good-to-great": "https://covers.openlibrary.org/b/id/8739055-L.jpg",
  "lean-startup": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&h=420&fit=crop&crop=center",
  // Tech
  "clean-code": "https://covers.openlibrary.org/b/id/8621657-L.jpg",
  "design-patterns": "https://covers.openlibrary.org/b/id/8739038-L.jpg",
  "pragmatic-programmer": "https://covers.openlibrary.org/b/id/8739032-L.jpg",
  "you-dont-know-js": "https://covers.openlibrary.org/b/id/8739048-L.jpg",
  "intro-algorithms": "https://covers.openlibrary.org/b/id/8739045-L.jpg",
  // Classics
  "casual-vacancy": "https://covers.openlibrary.org/b/id/8231856-L.jpg",
  "the-past-is-rising": "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  "pride-prejudice": "https://covers.openlibrary.org/b/id/8739061-L.jpg",
  "to-kill-mockingbird": "https://covers.openlibrary.org/b/id/8228691-L.jpg",
  "great-gatsby": "https://covers.openlibrary.org/b/id/8739072-L.jpg",
  // Kids
  "harry-potter-1": "https://covers.openlibrary.org/b/id/8234422-L.jpg",
  "harry-potter-2": "https://covers.openlibrary.org/b/id/8739031-L.jpg",
  // Self help
  "atomic-habits": "https://covers.openlibrary.org/b/id/10519765-L.jpg",
};

// Hero cover – nature/bird-themed to match Figma's "Life Of The Wild" book
const HERO_COVER_URL =
  "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=280&h=380&fit=crop&crop=center";

// Genre pills with background images matching Figma
const genrePills = [
  {
    label: "People",
    value: "People",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&q=80",
  },
  {
    label: "History",
    value: "History",
    img: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=300&q=80",
  },
  {
    label: "Politics",
    value: "Politics",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=300&q=80",
  },
  {
    label: "Education",
    value: "Education",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&q=80",
  },
];

// Map sidebar category values → section element IDs
const CATEGORY_TO_SECTION_ID: Record<string, string> = {
  "New Arrivals": "section-new-arrivals",
  "Best Sellers": "section-best-sellers",
  "Crime Fiction": "section-crime-fiction",
  "Non Fiction": "section-non-fiction",
  "Famous Authors": "section-famous-authors",
  "Academics": "section-academics",
  "Business": "section-business",
  "Tech": "section-tech",
  "Classics": "section-classics",
};

// Check if a category is scrollable on the landing page
const SCROLLABLE_CATEGORIES = [
  "New Arrivals",
  "Best Sellers",
  "Crime Fiction",
  "Non Fiction",
  "Famous Authors",
  "Academics",
  "Business",
  "Tech",
  "Classics",
];

function BookImage({
  book,
  className = "",
  onClick,
}: {
  book: Book;
  className?: string;
  onClick?: () => void;
}) {
  const [imgError, setImgError] = React.useState(false);
  const imgSrc = bookCoverImages[book.id];

  if (imgSrc && !imgError) {
    return (
      <img
        src={imgSrc}
        alt={book.title}
        className={`object-cover w-full h-full ${className}`}
        onClick={onClick}
        onError={() => setImgError(true)}
        draggable={false}
      />
    );
  }

  return (
    <div
      onClick={onClick}
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${book.coverStyle.bgGradient} text-white p-2 ${className}`}
    >
      <span className="text-[9px] font-bold text-center leading-tight line-clamp-3">{book.title}</span>
      <span className="text-[7px] mt-1 opacity-70 text-center">{book.authorName}</span>
    </div>
  );
}

export default function BrowseView({
  onSelectBook,
  onSelectAuthor,
  likedBooks,
  onToggleLike,
  onAddToCart,
  searchQuery,
  categoryFilter,
  onSelectCategory,
}: BrowseViewProps) {
  // Carousel scroll refs — one per horizontal scroll section
  const newArrivalsRef = useRef<HTMLDivElement>(null);
  const recommendedRef = useRef<HTMLDivElement>(null);
  const recommendedRef2 = useRef<HTMLDivElement>(null);
  const bestSellersRef = useRef<HTMLDivElement>(null);
  const crimeFictionRef = useRef<HTMLDivElement>(null);
  const nonFictionRef = useRef<HTMLDivElement>(null);
  const academicsRef = useRef<HTMLDivElement>(null);
  const businessRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);
  const classicsRef = useRef<HTMLDivElement>(null);

  // Scroll a carousel left or right
  const handleScroll = useCallback(
    (ref: React.RefObject<HTMLDivElement | null>, dir: "left" | "right") => {
      if (ref.current) {
        ref.current.scrollBy({ left: dir === "left" ? -350 : 350, behavior: "smooth" });
      }
    },
    []
  );

  const isLiked = (bookId: string) => likedBooks.some((b) => b.id === bookId);

  // ─── Scroll-to-section when a sidebar category is selected ───────────────
  useEffect(() => {
    if (!categoryFilter) return;

    // Only scroll if it is one of the scrollable sections
    if (!SCROLLABLE_CATEGORIES.includes(categoryFilter)) return;

    const sectionId = CATEGORY_TO_SECTION_ID[categoryFilter];
    if (!sectionId) return;

    const timer = setTimeout(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        const container = document.getElementById("main-scroll-container");
        if (el && container) {
          const containerTop = container.getBoundingClientRect().top;
          const elTop = el.getBoundingClientRect().top;
          const offset = elTop - containerTop + container.scrollTop - 8; // 8px breathing room
          container.scrollTo({ top: offset, behavior: "smooth" });
        } else if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }, 150);

    return () => clearTimeout(timer);
  }, [categoryFilter]);

  // ─── Filtered book list for search and/or tag filtering ───────────────────
  const filteredBooks = books.filter((book) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        book.title.toLowerCase().includes(q) ||
        book.authorName.toLowerCase().includes(q) ||
        book.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (categoryFilter) {
      if (categoryFilter === "New Arrivals") {
        return [
          "death-before-breakfast",
          "the-past-is-rising",
          "atomic-habits",
          "brief-history-of-time",
          "educated",
          "lean-startup",
        ].includes(book.id);
      }
      if (categoryFilter === "Best Sellers") {
        return [
          "the-psychology-of-money",
          "harry-potter-1",
          "atomic-habits",
          "the-richest-man-in-babylon",
          "sapiens",
          "becoming",
        ].includes(book.id);
      }
      const normFilter = categoryFilter.toLowerCase();
      const normCategory = book.category.toLowerCase();

      // Check category match
      if (normFilter === "non fiction" || normFilter === "non-fiction") {
        if (normCategory === "non fiction") return true;
      }
      if (normCategory === normFilter) return true;

      // Check smart tag match
      return book.tags.some((t) => {
        const tag = t.toLowerCase();
        if (normFilter === "politics" && tag.includes("polit")) return true;
        if (normFilter === "people" && (tag.includes("biograph") || tag.includes("memoir") || tag.includes("person"))) return true;
        return tag === normFilter || tag.includes(normFilter);
      });
    }
    return true;
  });

  // Curated lists for named shelves
  const newArrivals = books.filter((b) =>
    [
      "death-before-breakfast",
      "the-past-is-rising",
      "educated",
      "lean-startup",
      "thinking-fast-slow",
      "silkworm",
    ].includes(b.id)
  );

  const recommendedBooks = books.filter((b) =>
    [
      "casual-vacancy",
      "the-richest-man-in-babylon",
      "cuckoos-calling",
      "the-psychology-of-money",
      "atomic-habits",
      "clean-code",
      "pride-prejudice",
      "sapiens",
    ].includes(b.id)
  );

  const bestSellers = books.filter((b) =>
    [
      "the-psychology-of-money",
      "harry-potter-1",
      "atomic-habits",
      "sapiens",
      "becoming",
      "to-kill-mockingbird",
      "the-richest-man-in-babylon",
    ].includes(b.id)
  );

  // ─── RENDER FILTERED GRID VIEW (for Search OR Genre Tag Pills clicks) ───
  const showFilteredGrid = !!searchQuery || (!!categoryFilter && !SCROLLABLE_CATEGORIES.includes(categoryFilter));

  if (showFilteredGrid) {
    return (
      <div className="p-5 sm:p-7 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900">
              {searchQuery ? `Results for "${searchQuery}"` : `Books in "${categoryFilter}"`}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">Found {filteredBooks.length} matches</p>
          </div>
          {categoryFilter && (
            <button
              onClick={() => onSelectCategory(null)}
              className="text-xs text-amber-900 hover:text-amber-950 font-semibold bg-amber-50 hover:bg-amber-100/80 px-3 py-1.5 rounded-full border border-amber-200 transition-colors"
            >
              Clear Filter
            </button>
          )}
        </div>
        {filteredBooks.length === 0 ? (
          <div className="py-20 text-center text-stone-400 text-sm border border-dashed border-stone-200 rounded-2xl">
            No matching books found.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white border border-stone-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group/card cursor-pointer"
                onClick={() => onSelectBook(book)}
              >
                <div className="w-full h-44 relative overflow-hidden">
                  <BookImage book={book} className="group-hover/card:scale-105 transition-transform duration-300" />
                  <button
                    onClick={(e) => { e.stopPropagation(); onToggleLike(book); }}
                    className={`absolute top-2 right-2 p-1.5 rounded-full shadow-md transition-all z-10 opacity-0 group-hover/card:opacity-100 ${
                      isLiked(book.id) ? "!opacity-100 bg-white text-red-600" : "bg-white/90 text-stone-400 hover:text-red-600"
                    }`}
                  >
                    <Heart size={12} className={isLiked(book.id) ? "fill-red-600" : ""} />
                  </button>
                </div>
                <div className="p-2.5">
                  <h4 className="text-xs font-bold text-stone-900 truncate">{book.title}</h4>
                  <p className="text-[10px] text-stone-500 mt-0.5 truncate">by {book.authorName}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ─── MAIN BROWSE VIEW (Landing Page with Sections) ───────────────────────
  return (
    <div className="">
      {/* ===== HERO BANNER ===== */}
      <div className="mx-4 sm:mx-6 mt-4 sm:mt-5 rounded-2xl bg-[#FFFDF6] border border-stone-100 shadow-sm overflow-hidden relative">
        <div className="flex items-center justify-between p-6 sm:p-8 min-h-[148px]">
          {/* Left Text */}
          <div className="flex-1 max-w-sm z-10">
            <h2 className="text-xl sm:text-[22px] font-bold text-stone-900 leading-snug">
              The Echo of our{" "}
              <span className="italic font-serif font-black text-stone-800">Silent Pages</span>
            </h2>
            <p className="text-xs text-stone-500 mt-2 leading-relaxed max-w-[300px]">
              A global publishing technology pavilion designed to run alongside major international book fairs
            </p>
            <button
              onClick={() => onSelectBook(books[0])}
              className="mt-4 flex items-center gap-2 text-xs font-semibold text-stone-800 hover:text-stone-600 transition-colors group"
            >
              Explore More
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right - Floating Book with decoration */}
          <div className="relative flex-shrink-0 mr-2 mt-2">
            {/* Decorative amber circle */}
            <div className="absolute -top-8 -right-4 w-36 h-36 bg-amber-50 rounded-full opacity-70" />
            {/* Book cover – rotated like Figma */}
            <div
              className="relative z-10 w-[72px] h-[100px] sm:w-[88px] sm:h-[124px] rounded-xl overflow-hidden shadow-[4px_6px_24px_rgba(0,0,0,0.18)] rotate-6 hover:rotate-2 transition-transform duration-300 cursor-pointer border-2 border-amber-200"
              onClick={() => onSelectBook(books[0])}
            >
              <img
                src={HERO_COVER_URL}
                alt="Life Of The Wild"
                className="w-full h-full object-cover"
              />
              {/* Book title overlay matching Figma */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-2 block">
                <p className="text-white text-[8px] font-bold leading-tight">Life Of The Wild</p>
              </div>
            </div>
          </div>
        </div>

        {/* Left / right chevron decoratives */}
        <button className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center border border-stone-100 shadow-sm hover:bg-stone-50 transition-colors opacity-50">
          <ChevronLeft size={12} className="text-stone-600" />
        </button>
        <button className="absolute right-28 sm:right-36 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center border border-stone-100 shadow-sm hover:bg-stone-50 transition-colors opacity-50">
          <ChevronRight size={12} className="text-stone-600" />
        </button>
      </div>

      {/* ===== GENRE PILLS ===== */}
      <div className="px-4 sm:px-6 mt-6">
        <h3 className="text-base font-bold text-stone-900 mb-3">Dive into Different Genres</h3>
        <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {genrePills.map((pill) => (
            <button
              key={pill.label}
              onClick={() => onSelectCategory(pill.value)}
              className="relative flex-shrink-0 rounded-full overflow-hidden group"
              style={{ width: "120px", height: "48px" }}
            >
              <img
                src={pill.img}
                alt={pill.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div
                className={`absolute inset-0 ${
                  categoryFilter === pill.value
                    ? "bg-stone-800/75"
                    : "bg-stone-800/60 group-hover:bg-stone-800/50"
                } transition-colors`}
              />
              <span className="relative z-10 text-white text-[13px] font-semibold">
                {pill.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ===== NEW ARRIVALS ===== */}
      <div id="section-new-arrivals" className="mt-7 px-4 sm:px-6 scroll-mt-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-stone-900">New Arrivals</h2>
            <p className="text-xs text-stone-500 mt-0.5">Trending books among readers</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleScroll(newArrivalsRef, "left")}
              className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
              aria-label="Scroll new arrivals left"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              onClick={() => handleScroll(newArrivalsRef, "right")}
              className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
              aria-label="Scroll new arrivals right"
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>

        <div
          ref={newArrivalsRef}
          className="flex gap-3 overflow-x-auto pb-2 scroll-smooth"
          style={{ scrollbarWidth: "none" }}
        >
          {newArrivals.map((book) => (
            <div
              key={book.id}
              className="flex-shrink-0 w-[120px] sm:w-[130px] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group/card relative"
              onClick={() => onSelectBook(book)}
            >
              <div className="w-full h-[168px] relative overflow-hidden">
                <BookImage
                  book={book}
                  className="group-hover/card:scale-105 transition-transform duration-300"
                />
                {/* Like button */}
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleLike(book); }}
                  className={`absolute top-2 right-2 p-1 rounded-full shadow-md transition-all z-10 opacity-0 group-hover/card:opacity-100 ${
                    isLiked(book.id)
                      ? "!opacity-100 bg-white text-red-600"
                      : "bg-white/90 text-stone-400 hover:text-red-600"
                  }`}
                >
                  <Heart size={10} className={isLiked(book.id) ? "fill-red-600" : ""} />
                </button>
              </div>
              {/* Title below the image — single instance */}
              <div className="p-2">
                <p className="text-[9px] font-bold text-stone-900 leading-tight line-clamp-2">{book.title}</p>
                <p className="text-[8px] text-stone-500 mt-0.5">by {book.authorName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== RECOMMENDED FOR YOU - Wide Cards ===== */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left Recommended Card */}
        <div className="mx-4 sm:mx-6 lg:mr-3 mb-4 lg:mb-0 bg-stone-50 rounded-2xl overflow-hidden border border-stone-100">
          <div className="p-5 pb-3">
            <h2 className="text-base font-bold text-stone-900">Recommended For You</h2>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              A global publishing technology pavilion designed to run alongside major international book fairs.
            </p>
          </div>
          <div
            ref={recommendedRef}
            className="flex gap-3 overflow-x-auto px-5 pb-5 scroll-smooth"
            style={{ scrollbarWidth: "none" }}
          >
            {recommendedBooks.map((book) => (
              <div
                key={book.id}
                className="flex-shrink-0 w-24 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group/card"
                onClick={() => onSelectBook(book)}
              >
                <div className="w-full h-32 relative overflow-hidden">
                  <BookImage
                    book={book}
                    className="group-hover/card:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="bg-white p-1.5">
                  <p className="text-[9px] font-bold text-stone-800 truncate">{book.title}</p>
                  <p className="text-[8px] text-stone-500 truncate">{book.authorName}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Chevron controls */}
          <div className="flex justify-between px-5 pb-3">
            <button
              onClick={() => handleScroll(recommendedRef, "left")}
              className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center shadow-sm hover:bg-stone-50 active:scale-95 transition-all"
              aria-label="Scroll recommended left"
            >
              <ChevronLeft size={14} className="text-stone-600" />
            </button>
            <button
              onClick={() => handleScroll(recommendedRef, "right")}
              className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center shadow-sm hover:bg-stone-50 active:scale-95 transition-all"
              aria-label="Scroll recommended right"
            >
              <ChevronRight size={14} className="text-stone-600" />
            </button>
          </div>
        </div>

        {/* Right Recommended Card */}
        <div className="mx-4 sm:mx-6 lg:ml-3 bg-amber-50 rounded-2xl overflow-hidden border border-amber-100">
          <div className="p-5 pb-3">
            <h2 className="text-base font-bold text-stone-900">Recommended</h2>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              A global publishing technology pavilion designed alongside major international book fairs.
            </p>
          </div>
          <div
            ref={recommendedRef2}
            className="flex gap-3 overflow-x-auto px-5 pb-5 scroll-smooth"
            style={{ scrollbarWidth: "none" }}
          >
            {books.slice(2, 8).map((book) => (
              <div
                key={book.id}
                className="flex-shrink-0 w-24 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group/card"
                onClick={() => onSelectBook(book)}
              >
                <div className="w-full h-32 relative overflow-hidden">
                  <BookImage
                    book={book}
                    className="group-hover/card:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="bg-white p-1.5">
                  <p className="text-[9px] font-bold text-stone-800 truncate">{book.title}</p>
                  <p className="text-[8px] text-stone-500 truncate">{book.authorName}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between px-5 pb-3">
            <button
              onClick={() => handleScroll(recommendedRef2, "left")}
              className="w-8 h-8 rounded-full bg-white border border-amber-200 flex items-center justify-center shadow-sm hover:bg-amber-50 active:scale-95 transition-all"
              aria-label="Scroll recommended 2 left"
            >
              <ChevronLeft size={14} className="text-stone-600" />
            </button>
            <button
              onClick={() => handleScroll(recommendedRef2, "right")}
              className="w-8 h-8 rounded-full bg-white border border-amber-200 flex items-center justify-center shadow-sm hover:bg-amber-50 active:scale-95 transition-all"
              aria-label="Scroll recommended 2 right"
            >
              <ChevronRight size={14} className="text-stone-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ===== OUR BEST SELLERS ===== */}
      <div id="section-best-sellers" className="mt-8 px-4 sm:px-6 scroll-mt-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-stone-900">Our Best Sellers</h2>
            <p className="text-xs text-stone-500 mt-0.5">Favourites from around the world</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleScroll(bestSellersRef, "left")}
              className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
              aria-label="Scroll best sellers left"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              onClick={() => handleScroll(bestSellersRef, "right")}
              className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
              aria-label="Scroll best sellers right"
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
        <div
          ref={bestSellersRef}
          className="flex gap-3 overflow-x-auto pb-2 scroll-smooth"
          style={{ scrollbarWidth: "none" }}
        >
          {bestSellers.map((book) => (
            <div
              key={book.id}
              className="flex-shrink-0 w-36 bg-white rounded-xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow group/card cursor-pointer"
              onClick={() => onSelectBook(book)}
            >
              <div className="w-full h-44 relative overflow-hidden">
                <BookImage
                  book={book}
                  className="group-hover/card:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleLike(book); }}
                  className={`absolute top-2 right-2 p-1.5 rounded-full shadow-md z-10 transition-all ${
                    isLiked(book.id)
                      ? "bg-white text-red-600 animate-pulse"
                      : "bg-white/90 text-stone-400 hover:text-red-600 opacity-0 group-hover/card:opacity-100"
                  }`}
                >
                  <Heart size={11} className={isLiked(book.id) ? "fill-red-600" : ""} />
                </button>
              </div>
              <div className="p-2.5">
                <h4 className="text-xs font-bold text-stone-900 truncate">{book.title}</h4>
                <p className="text-[10px] text-stone-500 mt-0.5 truncate">by {book.authorName}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={9} className="text-amber-500 fill-amber-500" />
                  <span className="text-[9px] font-bold text-stone-700">{book.rating}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); onSelectBook(book); }}
                  className="w-full mt-2.5 bg-stone-900 hover:bg-stone-700 text-white text-[10px] font-bold py-1.5 rounded-lg active:scale-95 transition-all"
                >
                  Read &amp; Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== SPEAK WITH AUTHORS ===== */}
      <section className="mt-8 px-4 sm:px-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-stone-900">Speak with Authors</h2>
            <p className="text-xs text-stone-500 mt-0.5">Bring books to life through interactive AI dialogue</p>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: "none" }}>
          {authors.map((author) => {
            const repBook = books.find((b) => b.authorId === author.id) || books[0];
            return (
              <div
                key={author.id}
                className="flex-shrink-0 w-72 bg-white rounded-2xl border border-stone-100 p-4 shadow-sm hover:shadow-md transition-all flex gap-4 group/card"
              >
                <div
                  className="w-20 h-28 rounded-xl overflow-hidden bg-stone-200 flex-shrink-0 cursor-pointer shadow-sm relative"
                  onClick={() => onSelectAuthor(author)}
                >
                  <img
                    src={author.photoUrl}
                    alt={author.name}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-1.5">
                    <span className="text-[8px] font-bold text-white uppercase tracking-wider">{author.tag}</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4
                      onClick={() => onSelectAuthor(author)}
                      className="text-xs font-bold text-stone-900 hover:underline cursor-pointer"
                    >
                      {author.name}
                    </h4>
                    <p className="text-[10px] text-stone-400 mt-0.5">Author of {repBook.title}</p>
                    <p className="text-[10px] text-stone-600 mt-1.5 line-clamp-2 leading-relaxed">{author.bio}</p>
                  </div>
                  <button
                    onClick={() => onSelectBook(repBook)}
                    className="mt-2 flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-bold py-1.5 rounded-lg transition-all active:scale-95"
                  >
                    <MessageSquare size={10} className="text-amber-400" /> Chat with Me
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== CRIME FICTION ===== */}
      <GenreShelf
        id="section-crime-fiction"
        title="Crime Fiction"
        subtitle="Gripping mysteries and noir thrillers"
        category="Crime Fiction"
        scrollRef={crimeFictionRef}
        onScrollLeft={() => handleScroll(crimeFictionRef, "left")}
        onScrollRight={() => handleScroll(crimeFictionRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== NON FICTION BOOKS ===== */}
      <GenreShelf
        id="section-non-fiction"
        title="Non-Fiction Books"
        subtitle="Informative, life-altering reads"
        category="Non Fiction"
        scrollRef={nonFictionRef}
        onScrollLeft={() => handleScroll(nonFictionRef, "left")}
        onScrollRight={() => handleScroll(nonFictionRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== FAMOUS AUTHORS ===== */}
      <section id="section-famous-authors" className="mt-8 px-4 sm:px-6 scroll-mt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-stone-900">Famous Authors</h2>
            <p className="text-xs text-stone-500 mt-0.5">Explore writers and their personal collection</p>
          </div>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: "none" }}>
          {authors.map((author) => (
            <div
              key={author.id}
              className="flex flex-col items-center flex-shrink-0 cursor-pointer group/author"
              onClick={() => onSelectAuthor(author)}
            >
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-stone-200 group-hover/author:border-amber-400 shadow-sm transition-all">
                <img
                  src={author.photoUrl}
                  alt={author.name}
                  className="w-full h-full object-cover group-hover/author:scale-105 transition-transform"
                  onError={(e) => {
                    const t = e.target as HTMLElement;
                    t.parentElement!.innerHTML = `<div class="w-full h-full bg-gradient-to-tr ${author.avatarColor} text-white font-bold text-sm flex items-center justify-center">${author.name.charAt(0)}</div>`;
                  }}
                />
              </div>
              <span className="text-[10px] font-bold text-stone-800 mt-2 text-center">{author.name}</span>
              <span className="text-[8px] text-stone-400 mt-0.5">{author.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ACADEMICS ===== */}
      <GenreShelf
        id="section-academics"
        title="Academics"
        subtitle="Knowledge from the world's greatest minds"
        category="Academics"
        scrollRef={academicsRef}
        onScrollLeft={() => handleScroll(academicsRef, "left")}
        onScrollRight={() => handleScroll(academicsRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== BUSINESS ===== */}
      <GenreShelf
        id="section-business"
        title="Business"
        subtitle="Build wealth and lead with confidence"
        category="Business"
        scrollRef={businessRef}
        onScrollLeft={() => handleScroll(businessRef, "left")}
        onScrollRight={() => handleScroll(businessRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== TECH BOOKS ===== */}
      <GenreShelf
        id="section-tech"
        title="Tech Books"
        subtitle="Essential reads for modern software engineers"
        category="Tech"
        scrollRef={techRef}
        onScrollLeft={() => handleScroll(techRef, "left")}
        onScrollRight={() => handleScroll(techRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== CLASSICS ===== */}
      <GenreShelf
        id="section-classics"
        title="Classics"
        subtitle="Timeless literature through the ages"
        category="Classics"
        scrollRef={classicsRef}
        onScrollLeft={() => handleScroll(classicsRef, "left")}
        onScrollRight={() => handleScroll(classicsRef, "right")}
        onSelectBook={onSelectBook}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        onSelectAuthor={onSelectAuthor}
      />

      {/* ===== FOOTER ===== */}
      <footer className="relative bg-[#F5F9FD] border-t border-blue-100/50 pt-16 pb-0 mt-16 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#0F172A]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                  <path d="M6 6h10" />
                  <path d="M6 10h10" />
                </svg>
                <span className="text-[17px] font-semibold tracking-tight select-none">
                  <span className="text-[#2563EB] font-bold">Chai</span>
                  <span className="text-[#2563EB] font-normal ml-0.5">Reader</span>
                </span>
              </div>
              <p className="text-stone-505 text-xs leading-relaxed max-w-sm">
                Chai Reader is an AI-powered book commerce platform designed to transform how people discover and experience books—through reading, chatting with books, and more. It is owned and operated by Ailaysa Technologies Pvt Ltd.
              </p>
            </div>
            
            <div className="space-y-3">
              <h5 className="text-[13px] font-bold tracking-wider text-stone-900 uppercase">Quick Links</h5>
              <ul className="space-y-2 text-[12px] font-medium text-stone-500">
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">About</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Contact</a></li>
                <li><button onClick={() => onSelectCategory(null)} className="hover:text-[#2563EB] transition-colors text-left cursor-pointer">Home</button></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Support / Help Center</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-[13px] font-bold tracking-wider text-stone-900 uppercase">For Partners</h5>
              <ul className="space-y-2 text-[12px] font-medium text-stone-500">
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">For Authors</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">For Publishers</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Become a Partner</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-[13px] font-bold tracking-wider text-stone-900 uppercase">Legal</h5>
              <ul className="space-y-2 text-[12px] font-medium text-stone-500">
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Terms &amp; Conditions</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#2563EB] transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-200/50 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400">
            <span>© 2026 Chai Reader. All rights reserved.</span>
          </div>
        </div>

        {/* Waves graphics at bottom */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none">
          <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 C300,100 600,20 900,80 L1200,40 L1200,120 L0,120 Z" fill="#EEF4FF" opacity="0.5" />
            <path d="M0,80 C360,40 720,100 1080,60 L1200,80 L1200,120 L0,120 Z" fill="#E0EBFF" opacity="0.7" />
            <path d="M0,100 C300,60 600,100 900,60 L1200,90 L1200,120 L0,120 Z" fill="#D2E4FF" opacity="0.9" />
          </svg>
        </div>
      </footer>
    </div>
  );
}

// ─── Genre Shelf Component (replaces renderGenreShelf function) ──────────────
interface GenreShelfProps {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  onScrollLeft: () => void;
  onScrollRight: () => void;
  onSelectBook: (book: Book) => void;
  onToggleLike: (book: Book) => void;
  isLiked: (bookId: string) => boolean;
  onSelectAuthor: (author: Author) => void;
}

function GenreShelf({
  id,
  title,
  subtitle,
  category,
  scrollRef,
  onScrollLeft,
  onScrollRight,
  onSelectBook,
  onToggleLike,
  isLiked,
  onSelectAuthor,
}: GenreShelfProps) {
  const shelfBooks = books.filter((b) => b.category === category);
  if (shelfBooks.length === 0) return null;

  return (
    <section id={id} className="mt-8 px-4 sm:px-6 scroll-mt-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-base font-bold text-stone-900">{title}</h2>
          <p className="text-xs text-stone-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onScrollLeft}
            className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={13} />
          </button>
          <button
            onClick={onScrollRight}
            className="p-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 shadow-sm active:scale-95 transition-all"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        {shelfBooks.map((book) => (
          <div
            key={book.id}
            className={`flex-shrink-0 w-36 bg-white rounded-xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow group/card cursor-pointer book-card-${book.id} focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500`}
            onClick={() => onSelectBook(book)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectBook(book);
              }
            }}
          >
            <div className="w-full h-44 relative overflow-hidden">
              <BookImage
                book={book}
                className="group-hover/card:scale-105 transition-transform duration-300"
              />
              <button
                onClick={(e) => { e.stopPropagation(); onToggleLike(book); }}
                className={`absolute top-2 right-2 p-1.5 rounded-full shadow-md z-10 transition-all ${
                  isLiked(book.id)
                    ? "bg-white text-red-600"
                    : "bg-white/90 text-stone-400 hover:text-red-600 opacity-0 group-hover/card:opacity-100"
                }`}
              >
                <Heart size={11} className={isLiked(book.id) ? "fill-red-600" : ""} />
              </button>
            </div>
            <div className="p-2.5">
              <h4 className="text-xs font-bold text-stone-900 truncate">{book.title}</h4>
              <p
                onClick={(e) => {
                  e.stopPropagation();
                  const auth = authors.find((a) => a.name === book.authorName);
                  if (auth) onSelectAuthor(auth);
                }}
                className="text-[10px] text-stone-500 mt-0.5 truncate hover:underline hover:text-[#b45309] cursor-pointer"
              >
                by {book.authorName}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={9} className="text-amber-500 fill-amber-500" />
                <span className="text-[9px] font-bold text-stone-700">{book.rating}</span>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onSelectBook(book); }}
                className="w-full mt-2.5 bg-stone-900 hover:bg-stone-700 text-white text-[10px] font-bold py-1.5 rounded-lg active:scale-95 transition-all"
              >
                Read &amp; Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
