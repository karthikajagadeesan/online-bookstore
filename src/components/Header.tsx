"use client";
import React, { useState } from "react";
import {
  Heart,
  ShoppingCart,
  Search,
  Menu,
  Trash2,
  BookOpen,
  Star,
  ArrowRight,
  Home,
} from "lucide-react";
import { Book, CartItem } from "../data/books";

// Real cover image URLs — mirrors BrowseView & BookDetailView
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
  "cosmos-sagan": "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=420&fit=crop",
  "the-psychology-of-money": "https://covers.openlibrary.org/b/id/10519667-L.jpg",
  "the-richest-man-in-babylon": "https://covers.openlibrary.org/b/id/8231484-L.jpg",
  "zero-to-one": "https://covers.openlibrary.org/b/id/8372489-L.jpg",
  "good-to-great": "https://covers.openlibrary.org/b/id/8739055-L.jpg",
  "lean-startup": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&h=420&fit=crop",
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

/** Tiny book thumbnail — real photo with gradient fallback */
function MiniBookCover({ book, width = "w-10", height = "h-14" }: { book: Book; width?: string; height?: string }) {
  const [imgError, setImgError] = React.useState(false);
  const src = bookCoverImages[book.id];
  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={book.title}
        className={`${width} ${height} object-cover rounded flex-shrink-0 shadow-sm border border-stone-200`}
        onError={() => setImgError(true)}
        draggable={false}
      />
    );
  }
  return (
    <div className={`${width} ${height} rounded flex-shrink-0 shadow-sm border border-stone-200 bg-gradient-to-br ${book.coverStyle.bgGradient} flex items-center justify-center`}>
      <BookOpen size={12} className="text-white/70" />
    </div>
  );
}

interface HeaderProps {
  activeView: string;
  selectedBook?: Book;
  selectedAuthorName?: string;
  onNavigateToBrowse: () => void;
  onNavigateToAuthor: (authorId: string) => void;
  likedBooks: Book[];
  cartBooks: CartItem[];
  onRemoveFromCart: (bookId: string) => void;
  onRemoveFromLiked: (bookId: string) => void;
  onSelectBook: (book: Book) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenMobileMenu: () => void;
  onAddToCart?: (book: Book) => void;
  onDecreaseQuantity?: (bookId: string) => void;
}

export default function Header({
  activeView,
  selectedBook,
  selectedAuthorName,
  onNavigateToBrowse,
  onNavigateToAuthor,
  likedBooks,
  cartBooks,
  onRemoveFromCart,
  onRemoveFromLiked,
  onSelectBook,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onAddToCart,
  onDecreaseQuantity,
}: HeaderProps) {
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showHeartsPanel, setShowHeartsPanel] = useState(false);
  const [showUserPanel, setShowUserPanel] = useState(false);
  const [userLoggedIn, setUserLoggedIn] = useState(true);

  const totalItems = cartBooks.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartBooks.reduce((sum, item) => sum + (item.book.price * item.quantity), 0);

  const handleBookClick = (book: Book) => {
    onSelectBook(book);
    setShowCartDrawer(false);
    setShowHeartsPanel(false);
  };

  const renderBreadcrumbs = () => (
    <nav className="flex items-center gap-1.5 text-xs text-stone-500 font-medium select-none truncate">
      <button
        onClick={onNavigateToBrowse}
        className="hover:text-stone-900 transition-colors cursor-pointer flex items-center gap-1 font-semibold"
      >
        <Home size={13} /> Browse
      </button>
      {activeView === "book-detail" && selectedBook && (
        <>
          <span className="text-stone-400">/</span>
          <span className="text-stone-850 font-bold truncate max-w-[150px] sm:max-w-[200px]">
            {selectedBook.title}
          </span>
        </>
      )}
      {activeView === "author-profile" && selectedAuthorName && (
        <>
          <span className="text-stone-400">/</span>
          <button onClick={onNavigateToBrowse} className="hover:text-stone-900 transition-colors">
            Authors
          </button>
          <span className="text-stone-400">/</span>
          <span className="text-stone-950 font-bold">{selectedAuthorName}</span>
        </>
      )}
    </nav>
  );

  return (
    <header className="sticky top-0 right-0 left-0 bg-[#FAF9F4]/95 backdrop-blur-md border-b border-stone-200/50 px-4 sm:px-6 py-3 flex items-center justify-between z-30">
      {/* Left: Mobile menu + Breadcrumbs (hidden in browse view on desktop) */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="p-1 rounded-md text-stone-700 hover:bg-stone-100 md:hidden transition-all"
        >
          <Menu size={20} />
        </button>
        {/* Show breadcrumbs only in non-browse views */}
        {activeView !== "browse" && renderBreadcrumbs()}
      </div>

      {/* Center: Search bar (browse view only) or empty spacer */}
      {activeView === "browse" ? (
        <div className="hidden sm:flex items-center relative  w-full mx-4">
          <Search className="absolute left-3 text-stone-400" size={14} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search book title or author..."
            className="w-full text-sm pl-9 pr-4 py-2 rounded-full border border-stone-200 bg-white hover:border-stone-300 focus:border-stone-400 focus:bg-white outline-none transition-all placeholder:text-stone-400"
          />
        </div>
      ) : (
        <div className="hidden sm:block flex-1 max-w-md mx-4" />
      )}

      {/* Right: Icons + Login */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Mobile search */}
        {activeView === "browse" && (
          <div className="sm:hidden flex items-center relative">
            <Search className="absolute left-2.5 text-stone-400" size={12} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-28 text-xs pl-7 pr-2 py-1.5 rounded-full border border-stone-200 bg-stone-50 outline-none"
            />
          </div>
        )}

        {/* Heart / Wishlist */}
        <div className="relative">
          <button
            onClick={() => {
              setShowHeartsPanel(!showHeartsPanel);
              setShowCartDrawer(false);
              setShowUserPanel(false);
            }}
            className={`p-2 rounded-full transition-colors relative ${
              showHeartsPanel ? "text-red-600 bg-red-50" : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            <Heart size={18} className={likedBooks.length > 0 ? "fill-red-600 text-red-600" : ""} />
            {likedBooks.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-600 text-white text-[8px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {likedBooks.length}
              </span>
            )}
          </button>

          {showHeartsPanel && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-stone-100 p-3 z-50 animate-fade-in">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2 mb-2">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1">
                  <Heart size={12} className="fill-red-600 text-red-600" /> Wishlist ({likedBooks.length})
                </span>
                <button onClick={() => setShowHeartsPanel(false)} className="text-[10px] text-stone-400 hover:text-stone-700">
                  Close
                </button>
              </div>
              {likedBooks.length === 0 ? (
                <div className="py-6 text-center text-stone-400 text-xs">No books liked yet.</div>
              ) : (
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {likedBooks.map((book) => (
                    <div
                      key={book.id}
                      onClick={() => handleBookClick(book)}
                      className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-stone-50 cursor-pointer group"
                    >
                      <MiniBookCover book={book} width="w-10" height="h-14" />
                      <div className="flex-1 min-w-0 pr-1">
                        <h4 className="text-xs font-bold text-stone-900 truncate">{book.title}</h4>
                        <p className="text-[10px] text-stone-500 truncate">{book.authorName}</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); onRemoveFromLiked(book.id); }}
                        className="p-1 text-stone-300 hover:text-red-500 rounded"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Shopping Cart */}
        <div className="relative font-sans">
          <button
            onClick={() => {
              setShowCartDrawer(!showCartDrawer);
              setShowHeartsPanel(false);
              setShowUserPanel(false);
            }}
            className={`p-2 rounded-full transition-colors relative ${
              showCartDrawer ? "text-amber-600 bg-amber-50" : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            <ShoppingCart size={18} />
            {cartBooks.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {cartBooks.length}
              </span>
            )}
          </button>

          {showCartDrawer && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-stone-100 p-4 z-50 animate-fade-in">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2 mb-3">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5 font-sans">
                  <ShoppingCart size={13} className="text-amber-600" /> Cart ({cartBooks.length})
                </span>
                <button onClick={() => setShowCartDrawer(false)} className="text-[10px] text-stone-400 hover:text-stone-700">
                  Close
                </button>
              </div>
              {cartBooks.length === 0 ? (
                <div className="py-8 text-center text-stone-400 text-xs">Your cart is empty.</div>
              ) : (
                <div className="space-y-4">
                  <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                    {cartBooks.map((item) => {
                      const { book, quantity } = item;
                      return (
                        <div
                          key={book.id}
                          onClick={() => handleBookClick(book)}
                          className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-stone-50 cursor-pointer border border-stone-50 hover:border-stone-105 transition-all"
                        >
                          <MiniBookCover book={book} width="w-10" height="h-14" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-stone-900 truncate">{book.title}</h4>
                            <p className="text-[10px] text-stone-500 truncate">{book.authorName}</p>
                            <div className="flex justify-between items-center mt-1.5" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center gap-1 bg-stone-100 border border-stone-200 px-1 rounded-md">
                                <button
                                  onClick={(e) => { e.stopPropagation(); onDecreaseQuantity?.(book.id); }}
                                  className="w-4 h-4 text-stone-605 hover:bg-stone-200 rounded flex items-center justify-center text-[10px] font-bold active:scale-90 transition-colors"
                                  title="Decrease quantity"
                                >
                                  -
                                </button>
                                <span className="text-[10px] font-extrabold text-stone-800 px-1 min-w-4 text-center">{quantity}</span>
                                <button
                                  onClick={(e) => { e.stopPropagation(); onAddToCart?.(book); }}
                                  className="w-4 h-4 text-stone-605 hover:bg-stone-200 rounded flex items-center justify-center text-[10px] font-bold active:scale-90 transition-colors"
                                  title="Increase quantity"
                                >
                                  +
                                </button>
                              </div>
                              <div className="text-right">
                                <span className="text-[9px] text-stone-400 block">${book.price.toFixed(2)} ea</span>
                                <span className="text-[10px] font-extrabold text-amber-700">${(book.price * quantity).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); onRemoveFromCart(book.id); }}
                            className="p-1.5 text-stone-450 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            title="Remove item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-stone-100 pt-3 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-stone-600">
                      <span>Total quantity:</span>
                      <span className="font-bold text-stone-900">{totalItems}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-stone-600">
                      <span>Total amount:</span>
                      <span className="text-sm font-bold text-stone-900">${totalPrice.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={() => { alert(`Checked out ${totalItems} items for $${totalPrice.toFixed(2)}!`); setShowCartDrawer(false); }}
                      className="w-full flex items-center justify-center gap-1.5 bg-stone-950 hover:bg-stone-800 py-2 rounded-lg text-xs font-semibold text-white active:scale-95 transition-all"
                    >
                      Checkout <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Login / User button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserPanel(!showUserPanel);
              setShowCartDrawer(false);
              setShowHeartsPanel(false);
            }}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-sm font-medium transition-all ${
              showUserPanel
                ? "border-stone-400 bg-stone-100 text-stone-900"
                : "border-stone-300 text-stone-700 hover:border-stone-400 hover:bg-stone-50"
            }`}
          >
            {userLoggedIn ? (
              <>
                <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-[8px] font-bold text-amber-400">
                  K
                </div>
                <span className="hidden sm:inline text-xs">Karthika</span>
              </>
            ) : (
              <span className="text-xs font-medium">Login</span>
            )}
          </button>

          {showUserPanel && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-100 p-4 z-50 animate-fade-in">
              {userLoggedIn ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center font-bold text-sm text-amber-400">
                      K
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-stone-900">Karthika</h4>
                      <p className="text-[10px] text-stone-400">karthika@gmail.com</p>
                    </div>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-100 text-[10px] space-y-1 text-stone-700">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-stone-400 uppercase tracking-wider text-[8px]">Membership</span>
                      <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold flex items-center gap-0.5">
                        <Star size={7} className="fill-current" /> PREMIUM
                      </span>
                    </div>
                    <div>Member since: Jan 2026</div>
                    <div>Books read: 24</div>
                  </div>
                  <div className="border-t border-stone-100 pt-3">
                    <button
                      onClick={() => setUserLoggedIn(false)}
                      className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs py-1.5 rounded-lg transition-all"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-center py-2">
                  <BookOpen className="mx-auto text-amber-600" size={32} />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900">Unlock Premium Library</h4>
                    <p className="text-[10px] text-stone-500 mt-1 max-w-[200px] mx-auto leading-relaxed">
                      Log in to access your library, highlights, and AI chat.
                    </p>
                  </div>
                  <button
                    onClick={() => { setUserLoggedIn(true); setShowUserPanel(false); }}
                    className="w-full bg-stone-950 hover:bg-stone-800 py-1.5 rounded-lg text-xs font-bold text-white active:scale-95 transition-all"
                  >
                    Log In
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
