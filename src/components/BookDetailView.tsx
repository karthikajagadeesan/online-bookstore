import React, { useState } from "react";
import { ChevronDown, ChevronUp, Star, Heart, Bookmark, ShoppingBag, MessageCircle, ChevronRight } from "lucide-react";
import { Book, books, Author, authors } from "../data/books";
import BookCover from "./BookCover";

// Shared real cover image map (mirrors BrowseView)
const bookCoverImages: Record<string, string> = {
  "death-before-breakfast": "https://covers.openlibrary.org/b/id/8739161-L.jpg",
  "cuckoos-calling": "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  "silkworm": "https://covers.openlibrary.org/b/id/10710461-L.jpg",
  "gone-girl": "https://covers.openlibrary.org/b/id/8231490-L.jpg",
  "girl-with-dragon-tattoo": "https://covers.openlibrary.org/b/id/8739060-L.jpg",
  "mystery-nile": "https://covers.openlibrary.org/b/id/8371591-L.jpg",
  "sapiens": "https://covers.openlibrary.org/b/id/8091688-L.jpg",
  "educated": "https://covers.openlibrary.org/b/id/9253216-L.jpg",
  "becoming": "https://covers.openlibrary.org/b/id/8940558-L.jpg",
  "brief-answers-questions": "https://covers.openlibrary.org/b/id/8228960-L.jpg",
  "the-body": "https://covers.openlibrary.org/b/id/9285394-L.jpg",
  "brief-history-of-time": "https://covers.openlibrary.org/b/id/8228743-L.jpg",
  "thinking-fast-slow": "https://covers.openlibrary.org/b/id/8384681-L.jpg",
  "origin-species": "https://covers.openlibrary.org/b/id/8739050-L.jpg",
  "republic-plato": "https://covers.openlibrary.org/b/id/8739045-L.jpg",
  "cosmos-sagan": "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=420&fit=crop&crop=center",
  "the-psychology-of-money": "https://covers.openlibrary.org/b/id/10519667-L.jpg",
  "the-richest-man-in-babylon": "https://covers.openlibrary.org/b/id/8231484-L.jpg",
  "zero-to-one": "https://covers.openlibrary.org/b/id/8372489-L.jpg",
  "good-to-great": "https://covers.openlibrary.org/b/id/8739055-L.jpg",
  "lean-startup": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&h=420&fit=crop&crop=center",
  "clean-code": "https://covers.openlibrary.org/b/id/8621657-L.jpg",
  "design-patterns": "https://covers.openlibrary.org/b/id/8739038-L.jpg",
  "pragmatic-programmer": "https://covers.openlibrary.org/b/id/8739032-L.jpg",
  "you-dont-know-js": "https://covers.openlibrary.org/b/id/8739048-L.jpg",
  "intro-algorithms": "https://covers.openlibrary.org/b/id/8739045-L.jpg",
  "casual-vacancy": "https://covers.openlibrary.org/b/id/8231856-L.jpg",
  "the-past-is-rising": "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  "pride-prejudice": "https://covers.openlibrary.org/b/id/8739061-L.jpg",
  "to-kill-mockingbird": "https://covers.openlibrary.org/b/id/8228691-L.jpg",
  "great-gatsby": "https://covers.openlibrary.org/b/id/8739072-L.jpg",
  "harry-potter-1": "https://covers.openlibrary.org/b/id/8234422-L.jpg",
  "harry-potter-2": "https://covers.openlibrary.org/b/id/8739031-L.jpg",
  "atomic-habits": "https://covers.openlibrary.org/b/id/10519765-L.jpg",
};

/** Shows the real cover photo when available, falls back to gradient BookCover */
function DetailBookCover({ book }: { book: Book }) {
  const [imgError, setImgError] = React.useState(false);
  const imgSrc = bookCoverImages[book.id];

  if (imgSrc && !imgError) {
    return (
      <img
        src={imgSrc}
        alt={book.title}
        className="w-full h-full object-cover"
        onError={() => setImgError(true)}
        draggable={false}
      />
    );
  }

  return (
    <BookCover
      title={book.title}
      author={book.authorName}
      gradientClass={book.coverStyle.bgGradient}
      textLight={book.coverStyle.textLight}
      pattern={book.coverStyle.pattern as any}
      size="xl"
    />
  );
}

interface BookDetailViewProps {
  book: Book;
  onSelectBook: (book: Book) => void;
  onSelectAuthor: (author: Author) => void;
  likedBooks: Book[];
  onToggleLike: (book: Book) => void;
  onAddToCart: (book: Book) => void;
  onOpenReader: () => void;
  onOpenChat: () => void;
}

export default function BookDetailView({
  book,
  onSelectBook,
  onSelectAuthor,
  likedBooks,
  onToggleLike,
  onAddToCart,
  onOpenReader,
  onOpenChat
}: BookDetailViewProps) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [authorExpanded, setAuthorExpanded] = useState(false);

  const isLiked = likedBooks.some(b => b.id === book.id);
  
  // Find author corresponding to the book
  const authorData = authors.find(a => a.id === book.authorId) || {
    id: "unknown",
    name: book.authorName,
    tag: "Author",
    photoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    avatarColor: "from-stone-500 to-stone-600",
    bio: "Prominent writer in modern literature, known for thematic depth and creative prose configurations.",
    booksCount: 1,
    rating: 4.5
  };

  // Get similar books in same category (excluding current book)
  const similarBooks = books.filter(b => b.category === book.category && b.id !== book.id);
  // Fallback if none: show first 3 books
  const recommendations = similarBooks.length > 0 ? similarBooks : books.filter(b => b.id !== book.id).slice(0, 3);

  return (
    <div className="p-4 sm:p-6 space-y-10 select-none max-w-5xl mx-auto">
      {/* Dynamic 2-column Detail block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Book cover + Primary Reading Actions */}
        <div className="md:col-span-4 flex flex-col items-center space-y-5">
          <div className="shadow-2xl rounded-xl overflow-hidden border border-stone-200" style={{ width: 224, height: 320 }}>
            <DetailBookCover book={book} />
          </div>

          {/* Reading Actions buttons */}
          <div className="w-full space-y-3 px-2 sm:px-6">
            <div className="grid grid-cols-2 gap-3.5">
              {/* Read button */}
              <button
                onClick={onOpenReader}
                className="w-full flex items-center justify-center gap-1.5 bg-white hover:bg-stone-50 border border-stone-300 font-semibold text-xs text-stone-900 py-2.5 rounded-lg active:scale-95 transition-all text-center"
              >
                <Bookmark size={14} className="text-stone-700" /> Read
              </button>

              {/* Chat now button */}
              <button
                onClick={onOpenChat}
                className="w-full flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-800 font-semibold text-xs text-white py-2.5 rounded-lg active:scale-95 transition-all text-center shadow-md"
              >
                <MessageCircle size={14} className="text-amber-500 fill-amber-500" /> Chat Now
              </button>
            </div>

            {/* Support Actions: Add to Cart & Heart Toggles */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onAddToCart(book);
                  alert(`"${book.title}" added to shopping cart!`);
                }}
                className="flex-1 flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold py-2 rounded-lg active:scale-95 transition-all text-center shadow-xs"
              >
                <ShoppingBag size={13} /> Add to Cart
              </button>
              <button
                onClick={() => onToggleLike(book)}
                className={`p-2 border rounded-lg active:scale-95 transition-all ${
                  isLiked
                    ? "bg-red-50 border-red-200 text-red-650"
                    : "bg-white border-stone-300 hover:bg-stone-50 text-stone-700"
                }`}
                title={isLiked ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={14} className={isLiked ? "fill-red-600 text-red-650" : ""} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Title, metadata, collapsed texts, reviews */}
        <div className="md:col-span-8 space-y-6">
          {/* Title & Author Info */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-stone-950 leading-tight tracking-tight">
              {book.title}
            </h1>
            <p className="text-xs font-medium text-stone-505 mt-2 flex items-center gap-1">
              Written by :{" "}
              <button
                onClick={() => onSelectAuthor(authorData as Author)}
                className="text-[#4C1D95] hover:underline font-bold text-xs hover:text-indigo-900 transition-colors"
              >
                {book.authorName}
              </button>
            </p>
          </div>

          {/* Genre Tag Pills */}
          <div className="flex flex-wrap gap-2">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1E40AF]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Rating summary */}
          <div className="flex items-center gap-2 border-y border-stone-150 py-2 text-xs font-bold text-stone-800">
            <div className="flex items-center text-amber-500">
              <Star size={14} className="fill-current" />
              <span className="ml-1 text-stone-900">{book.rating}</span>
            </div>
            <span className="text-stone-300">|</span>
            <span className="text-stone-500 font-medium">{book.reviewsCount} Ratings</span>
            <span className="text-stone-300">|</span>
            <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex items-center gap-1">
              AI verified
            </span>
          </div>

          {/* About the book description collapsible */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400">About the Book</h3>
            <p className={`text-xs text-stone-605 leading-relaxed text-justify ${descriptionExpanded ? "" : "line-clamp-3"}`}>
              {book.description}
            </p>
            <button
              onClick={() => setDescriptionExpanded(!descriptionExpanded)}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              {descriptionExpanded ? (
                <>
                  Read less <ChevronUp size={12} />
                </>
              ) : (
                <>
                  Read more <ChevronDown size={12} />
                </>
              )}
            </button>
          </div>

          {/* Product Details Grid */}
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4.5 space-y-3.5 shadow-2xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200 pb-1.5">
              Product Details
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px] font-medium text-stone-705">
              <div>
                <span className="text-stone-400 block mb-0.5">Publisher</span>
                <span className="text-stone-900 font-bold">{book.publisher}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">Publication date</span>
                <span className="text-stone-900 font-bold">{book.publicationDate}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">Language</span>
                <span className="text-stone-900 font-bold">{book.language}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">Print length</span>
                <span className="text-stone-900 font-bold">{book.printLength} pages</span>
              </div>
            </div>
          </div>

          {/* About the Author box profile */}
          <div className="border border-stone-200 rounded-2xl p-4 flex flex-col min-[500px]:flex-row gap-4 items-start bg-white shadow-2xs">
            {/* Author Avatar */}
            <div 
              className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-tr from-stone-400 to-stone-500 flex-shrink-0 cursor-pointer shadow-sm border border-stone-150"
              onClick={() => onSelectAuthor(authorData as Author)}
            >
              <img
                src={authorData.photoUrl}
                alt={authorData.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.parentElement!.innerHTML = `<div class="w-full h-full bg-gradient-to-tr ${authorData.avatarColor || "from-stone-500 to-stone-600"} text-white font-bold text-lg flex items-center justify-center">${authorData.name.charAt(0)}</div>`;
                }}
              />
            </div>
            {/* Biography details */}
            <div className="flex-1 space-y-1">
              <h4 
                onClick={() => onSelectAuthor(authorData as Author)}
                className="text-xs font-bold text-[#4C1D95] hover:underline cursor-pointer transition-colors"
              >
                {authorData.name}
              </h4>
              <p className="text-[9px] font-semibold text-stone-400 uppercase tracking-widest">{authorData.tag} Author</p>
              <p className={`text-[11px] text-stone-605 leading-relaxed text-justify mt-1.5 ${authorExpanded ? "" : "line-clamp-2"}`}>
                {authorData.bio}
              </p>
              <button
                onClick={() => setAuthorExpanded(!authorExpanded)}
                className="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer mt-1"
              >
                {authorExpanded ? (
                  <>
                    Read less <ChevronUp size={11} />
                  </>
                ) : (
                  <>
                    Read more <ChevronDown size={11} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Reviews list */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200 pb-2">
              Reviews & Ratings
            </h3>

            {book.reviews.length === 0 ? (
              <div className="py-6 text-center text-stone-400 font-medium text-xs select-none">
                No reviews available yet. Be the first to review this work!
              </div>
            ) : (
              <div className="space-y-3.5">
                {book.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 bg-stone-50/50 border border-stone-200/80 rounded-xl space-y-2 text-stone-700 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-stone-900 text-amber-500 font-bold text-[9px] flex items-center justify-center">
                          {rev.reviewerName.charAt(0)}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-stone-950">{rev.reviewerName}</span>
                          <span className="text-[9px] text-stone-400 font-medium ml-2">{rev.date}</span>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            className={i < rev.rating ? "fill-current" : "text-stone-300"}
                          />
                        ))}
                      </div>
                    </div>
                    {/* Collapsible comment */}
                    <p className="text-[11px] text-stone-605 leading-relaxed text-justify">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recommended "You might also like" bottom strip */}
      <section className="border-t border-stone-200/80 pt-8 mt-12">
        <h3 className="text-base font-bold text-stone-950 mb-5 tracking-tight flex items-center gap-1.5">
          You might also like <ChevronRight size={14} className="text-stone-400" />
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {recommendations.slice(0, 4).map((recBook) => (
            <div
              key={recBook.id}
              className="bg-white border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow group"
            >
              <div
                className="cursor-pointer w-full h-44 rounded-lg overflow-hidden mb-2.5 border border-stone-100"
                onClick={() => onSelectBook(recBook)}
              >
                <DetailBookCover book={recBook} />
              </div>

              <div>
                <h4 
                  onClick={() => onSelectBook(recBook)}
                  className="text-xs font-bold text-stone-900 truncate hover:text-amber-850 cursor-pointer transition-colors"
                >
                  {recBook.title}
                </h4>
                <p className="text-[10px] text-stone-500 mt-0.5 truncate">by {recBook.authorName}</p>
                <button
                  onClick={() => onSelectBook(recBook)}
                  className="w-full mt-3 bg-stone-950 hover:bg-stone-850 text-white text-[10px] font-bold py-1.5 rounded-lg active:scale-95 transition-all text-center"
                >
                  Read & Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
