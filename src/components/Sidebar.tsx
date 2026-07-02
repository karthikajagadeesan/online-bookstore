"use client";
import React from "react";
import {
  BookOpen,
  Star,
  Award,
  Briefcase,
  Cpu,
  BookMarked,
  Settings,
  Globe,
  Search,
  FlaskConical,
} from "lucide-react";

interface SidebarProps {
  currentCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  activeView: string;
  onNavigateToBrowse: () => void;
  isOpen?: boolean;
  onCloseMobile?: () => void;
}

const navItems = [
  { label: "Browse", value: null, icon: Globe },
  { label: "New Arrivals", value: "New Arrivals", icon: Star },
  { label: "Best Sellers", value: "Best Sellers", icon: Award },
  { label: "Crime Fiction", value: "Crime Fiction", icon: Search },
  { label: "Non-Fiction", value: "Non Fiction", icon: BookOpen },
  { label: "Famous Authors", value: "Famous Authors", icon: Award },
  { label: "Academics", value: "Academics", icon: FlaskConical },
  { label: "Business", value: "Business", icon: Briefcase },
  { label: "Tech Books", value: "Tech", icon: Cpu },
  { label: "Classics", value: "Classics", icon: BookMarked },
];

export default function Sidebar({
  currentCategory,
  onSelectCategory,
  activeView,
  onNavigateToBrowse,
  isOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const handleClick = (val: string | null) => {
    onSelectCategory(val);
    onNavigateToBrowse();
    if (onCloseMobile) onCloseMobile();
  };

  const isActive = (val: string | null) => {
    if (val === null) return activeView === "browse" && currentCategory === null;
    return currentCategory === val;
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#FAF8F4] border-r border-stone-200/60 select-none overflow-y-auto">
      {/* Logo */}
      <div
        className="flex items-center gap-2.5 px-5 py-5 cursor-pointer"
        onClick={() => handleClick(null)}
      >
        <BookOpen size={22} className="text-stone-900 flex-shrink-0" strokeWidth={1.5} />
        <span className="font-bold text-[#1a1a2e] text-[15px] tracking-tight">
          Chai Reader
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 pb-4 space-y-0.5">
        {navItems.map((item) => {
          const active = isActive(item.value);
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => handleClick(item.value)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                active
                  ? "bg-stone-900 text-white"
                  : "text-stone-600 hover:bg-stone-200/50 hover:text-stone-900"
              }`}
            >
              <Icon size={15} className={active ? "text-white" : "text-stone-500"} strokeWidth={active ? 2 : 1.5} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="px-3 pb-5 border-t border-stone-200/60 pt-3">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-200/50 hover:text-stone-900 transition-all text-left">
          <Settings size={15} className="text-stone-500" strokeWidth={1.5} />
          Settings
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:block w-52 h-screen sticky top-0 flex-shrink-0 z-20">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-56 h-full z-50 animate-slide-right flex flex-col">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
