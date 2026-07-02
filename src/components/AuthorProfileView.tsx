import React from "react";
import { Star, Heart } from "lucide-react";
import { Author, Book, books } from "../data/books";
import BookCover from "./BookCover";

// Shared real cover image map (mirrors BrowseView & BookDetailView)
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

/** Shows the real cover photo, falls back to gradient BookCover */
function RealBookCover({ book }: { book: Book }) {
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
      size="md"
    />
  );
}

interface AuthorProfileViewProps {
  author: Author;
  onSelectBook: (book: Book) => void;
  likedBooks: Book[];
  onToggleLike: (book: Book) => void;
}

export default function AuthorProfileView({
  author,
  onSelectBook,
  likedBooks,
  onToggleLike
}: AuthorProfileViewProps) {
  // Find all books by this author
  const authorBooks = books.filter((b) => b.authorId === author.id);

  // Group books to mimic the Figma's two distinct "Our New Releases" grids
  // Grid 1: Non-Harry Potter / Mainstream (Casual Vacancy, Cuckoo's Calling, etc.)
  // Grid 2: Harry Potter Series / Famous Classics
  const mainstreamBooks = authorBooks.filter((b) => !b.id.startsWith("harry-potter"));
  const harryPotterBooks = authorBooks.filter((b) => b.id.startsWith("harry-potter"));

  // Fallback: If author has few books (e.g. ZeeverseVault, Housel), divide evenly
  const grid1Books = mainstreamBooks.length > 0 ? mainstreamBooks : authorBooks.slice(0, Math.ceil(authorBooks.length / 2));
  const grid2Books = harryPotterBooks.length > 0 ? harryPotterBooks : authorBooks.slice(Math.ceil(authorBooks.length / 2));

  const isLiked = (bookId: string) => likedBooks.some(b => b.id === bookId);

  const renderBookGrid = (subtitle: string, bookList: Book[]) => {
    if (bookList.length === 0) return null;

    return (
      <div className="space-y-4">
        <div className="border-b border-stone-200 pb-2">
          <h3 className="text-base font-bold text-stone-950 tracking-tight">Our New Releases</h3>
          <p className="text-xs text-stone-400 font-sans mt-0.5">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {bookList.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-stone-200 rounded-xl p-3 flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow group/card"
            >
              {/* Cover wrapper */}
              <div
                className="cursor-pointer w-full h-44 rounded-lg overflow-hidden mb-3 border border-stone-100 relative"
                onClick={() => onSelectBook(b)}
              >
                <RealBookCover book={b} />

                {/* Wishlist toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleLike(b);
                  }}
                  className={`absolute top-2 right-2 p-1.5 bg-white/95 rounded-full shadow-md text-stone-500 hover:text-red-500 transition-colors z-10 opacity-0 group-hover/card:opacity-100 ${
                    isLiked(b.id) ? "!opacity-100 text-red-500" : ""
                  }`}
                >
                  <Heart size={11} className={isLiked(b.id) ? "fill-red-500" : ""} />
                </button>
              </div>

              {/* Text metadata */}
              <div>
                <h4
                  onClick={() => onSelectBook(b)}
                  className="text-xs font-bold text-stone-900 truncate hover:text-amber-850 cursor-pointer transition-colors"
                  title={b.title}
                >
                  {b.title}
                </h4>
                <p className="text-[9px] text-[#3B82F6] font-semibold mt-0.5 truncate">{b.authorName}</p>

                <div className="flex items-center gap-1 mt-1 text-[9px] text-stone-500">
                  <Star size={9} className="text-amber-500 fill-amber-500" />
                  <span className="font-bold text-stone-750">{b.rating}</span>
                  <span>({b.reviewsCount})</span>
                </div>

                <button
                  onClick={() => onSelectBook(b)}
                  className="w-full mt-3 bg-stone-950 hover:bg-stone-850 text-white text-[10px] font-bold py-1.5 rounded-lg active:scale-95 transition-all text-center shadow-2xs"
                >
                  Read & Chat
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 space-y-10 max-w-5xl mx-auto select-none">
      {/* Author Header Block */}
      <section className="flex flex-col md:flex-row gap-6 md:gap-8 items-start bg-[#FAF6F0]/65 border border-[#EBE5D9] rounded-2xl p-5 sm:p-6 shadow-xs">
        {/* Profile Image card */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-stone-300 relative shadow-md border border-stone-200 flex-shrink-0 mx-auto md:mx-0">
          <img
            src={author.photoUrl}
            alt={author.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLElement;
              target.parentElement!.innerHTML = `<div class="w-full h-full bg-gradient-to-tr ${author.avatarColor} text-white font-bold text-2xl flex items-center justify-center">${author.name.charAt(0)}</div>`;
            }}
          />
        </div>

        {/* Bio, name and tags */}
        <div className="flex-1 space-y-3 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 justify-center md:justify-start">
            <h1 className="text-xl sm:text-2xl font-serif font-black text-stone-900 leading-tight">
              {author.name}
            </h1>
            <span className="self-center font-semibold text-[10px] px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-100 uppercase tracking-wider">
              {author.tag}
            </span>
          </div>

          <p className="text-xs text-stone-605 leading-relaxed text-justify md:text-left">
            {author.bio}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 text-[10px] font-bold text-stone-700">
            <span>Books catalog: {author.booksCount} published</span>
            <span className="text-stone-300">|</span>
            <span className="flex items-center text-amber-500">
              <Star size={12} className="fill-current mr-0.5" /> {author.rating} Rating
            </span>
          </div>
        </div>
      </section>

      {/* Grid 1: Main releases */}
      {renderBookGrid("Trending books among readers", grid1Books)}

      {/* Grid 2: Wizarding or other segment */}
      {renderBookGrid("Famous collections by the author", grid2Books)}

      {/* Empty State warning if author has no books */}
      {authorBooks.length === 0 && (
        <div className="py-20 text-center text-stone-400 font-medium text-xs bg-white border border-dashed border-stone-200 rounded-2xl shadow-inner select-none">
          No books listed for this author in our database yet. Please check back later.
        </div>
      )}
    </div>
  );
}
