"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import BrowseView from "../components/BrowseView";
import BookDetailView from "../components/BookDetailView";
import AuthorProfileView from "../components/AuthorProfileView";
import ChatDrawer from "../components/ChatDrawer";
import EReader from "../components/EReader";
import { Book, Author, CartItem, books, authors } from "../data/books";
import { Menu } from "lucide-react";

export default function Home() {
  // Navigation & View States
  const [activeView, setActiveView] = useState<"browse" | "book-detail" | "author-profile">("browse");
  const [selectedBook, setSelectedBook] = useState<Book | undefined>(undefined);
  const [selectedAuthor, setSelectedAuthor] = useState<Author | undefined>(undefined);
  
  // Filtering & Search
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Wishlist & Shopping Cart States
  const [likedBooks, setLikedBooks] = useState<Book[]>([]);
  const [cartBooks, setCartBooks] = useState<CartItem[]>([]);

  // Interactive Overlays
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  
  // Responsive Mobile Menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync back history states or navigation resets
  const handleNavigateToBrowse = () => {
    setActiveView("browse");
    setSelectedBook(undefined);
    setSelectedAuthor(undefined);
    setSearchQuery("");
  };

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setActiveView("book-detail");
    // Auto-scroll main window to the top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectAuthor = (author: Author) => {
    setSelectedAuthor(author);
    setActiveView("author-profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toggle Heart likes (wishlist)
  const handleToggleLike = (book: Book) => {
    setLikedBooks((prev) => {
      const exists = prev.some((b) => b.id === book.id);
      if (exists) {
        return prev.filter((b) => b.id !== book.id);
      } else {
        return [...prev, book];
      }
    });
  };

  const handleRemoveFromLiked = (bookId: string) => {
    setLikedBooks((prev) => prev.filter((b) => b.id !== bookId));
  };

  // Cart operations
  const handleAddToCart = (book: Book) => {
    setCartBooks((prev) => {
      const existingItem = prev.find((item) => item.book.id === book.id);
      if (existingItem) {
        return prev.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { book, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (bookId: string) => {
    setCartBooks((prev) => prev.filter((item) => item.book.id !== bookId));
  };

  const handleDecreaseQuantity = (bookId: string) => {
    setCartBooks((prev) =>
      prev
        .map((item) =>
          item.book.id === bookId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCategorySelect = (category: string | null) => {
    // Always navigate to browse view first so sections are visible
    setActiveView("browse");
    setSelectedBook(undefined);
    setSelectedAuthor(undefined);
    setSearchQuery("");
    setCategoryFilter(category);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white text-stone-900 font-sans">
      {/* Sidebar - Desktop persistent and Mobile drawer */}
      <Sidebar
        currentCategory={categoryFilter}
        onSelectCategory={handleCategorySelect}
        activeView={activeView}
        onNavigateToBrowse={handleNavigateToBrowse}
        isOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Right Area: Header + Content scrolling pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header toolbar */}
        <Header
          activeView={activeView}
          selectedBook={selectedBook}
          selectedAuthorName={selectedAuthor?.name}
          onNavigateToBrowse={handleNavigateToBrowse}
          onNavigateToAuthor={(authorId) => {
            const auth = authors.find((a) => a.id === authorId);
            if (auth) handleSelectAuthor(auth);
          }}
          likedBooks={likedBooks}
          cartBooks={cartBooks}
          onRemoveFromCart={handleRemoveFromCart}
          onRemoveFromLiked={handleRemoveFromLiked}
          onSelectBook={handleSelectBook}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onAddToCart={handleAddToCart}
          onDecreaseQuantity={handleDecreaseQuantity}
        />

        {/* Dynamic View Panel under Header */}
        <div id="main-scroll-container" className="flex-1 overflow-y-auto">
          {activeView === "browse" && (
            <BrowseView
              onSelectBook={handleSelectBook}
              onSelectAuthor={handleSelectAuthor}
              likedBooks={likedBooks}
              onToggleLike={handleToggleLike}
              onAddToCart={handleAddToCart}
              searchQuery={searchQuery}
              categoryFilter={categoryFilter}
              onSelectCategory={handleCategorySelect}
            />
          )}

          {activeView === "book-detail" && selectedBook && (
            <BookDetailView
              book={selectedBook}
              onSelectBook={handleSelectBook}
              onSelectAuthor={handleSelectAuthor}
              likedBooks={likedBooks}
              onToggleLike={handleToggleLike}
              onAddToCart={handleAddToCart}
              onOpenReader={() => setReaderOpen(true)}
              onOpenChat={() => setChatDrawerOpen(true)}
            />
          )}

          {activeView === "author-profile" && selectedAuthor && (
            <AuthorProfileView
              author={selectedAuthor}
              onSelectBook={handleSelectBook}
              likedBooks={likedBooks}
              onToggleLike={handleToggleLike}
            />
          )}
        </div>
      </div>

      {/* Global Interactive Overlays */}
      
      {/* simulated AI Chat Drawer */}
      <ChatDrawer
        isOpen={chatDrawerOpen}
        onClose={() => setChatDrawerOpen(false)}
        book={selectedBook}
        author={selectedBook ? undefined : selectedAuthor}
      />

      {/* E-Reader full screen Modal */}
      <EReader
        isOpen={readerOpen}
        onClose={() => setReaderOpen(false)}
        book={selectedBook}
      />
    </div>
  );
}
