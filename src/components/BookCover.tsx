import React from "react";

interface BookCoverProps {
  title: string;
  author: string;
  gradientClass?: string;
  textLight?: boolean;
  pattern?: "stars" | "lines" | "circles" | "dots" | "waves" | "grid";
  size?: "sm" | "md" | "lg" | "xl";
}

export default function BookCover({
  title,
  author,
  gradientClass = "from-slate-900 via-indigo-950 to-slate-900",
  textLight = true,
  pattern = "lines",
  size = "md"
}: BookCoverProps) {
  // Dimensions based on size
  const sizeClasses = {
    sm: "w-24 h-36 text-[8px]",
    md: "w-36 h-52 text-[10px]",
    lg: "w-44 h-64 text-xs",
    xl: "w-56 h-80 text-sm"
  };

  const titleSizes = {
    sm: "text-[10px] leading-tight",
    md: "text-sm font-bold leading-snug",
    lg: "text-lg font-bold leading-snug",
    xl: "text-2xl font-bold leading-normal"
  };

  const authorSizes = {
    sm: "text-[7px]",
    md: "text-[10px] mt-1 opacity-90",
    lg: "text-xs mt-2 opacity-90",
    xl: "text-sm mt-3 opacity-90"
  };

  return (
    <div
      className={`relative ${sizeClasses[size]} rounded-r-md overflow-hidden flex flex-col justify-between p-4 shadow-xl border-l-[4px] border-black/30 transition-transform duration-300 hover:scale-[1.02] bg-gradient-to-br ${gradientClass} ${
        textLight ? "text-white" : "text-slate-900"
      }`}
      style={{
        boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.4), inset 1px 1px 1px rgba(255, 255, 255, 0.2)"
      }}
    >
      {/* 3D Spine Shadow Overlay */}
      <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none" />

      {/* Decorative Book Patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        {pattern === "stars" && (
          <div className="w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        )}
        {pattern === "lines" && (
          <div className="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fff_10px,#fff_12px)]" />
        )}
        {pattern === "circles" && (
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,transparent_20%,#fff_21%,#fff_23%,transparent_24%)] [background-size:28px_28px]" />
        )}
        {pattern === "dots" && (
          <div className="w-full h-full bg-[radial-gradient(#fff_2px,transparent_2px)] [background-size:8px_8px]" />
        )}
        {pattern === "waves" && (
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20' viewBox='0 0 80 20'%3E%3Cpath d='M0 10 Q20 20 40 10 T80 10' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E")`,
              backgroundSize: "40px 10px"
            }}
          />
        )}
        {pattern === "grid" && (
          <div 
            className="w-full h-full" 
            style={{
              backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }}
          />
        )}
      </div>

      {/* Ribbon marker overlay just for decoration at the top (only on larger covers) */}
      {(size === "lg" || size === "xl") && (
        <div className="absolute right-4 top-0 w-3 h-8 bg-red-600 rounded-b-sm shadow-md z-10" />
      )}

      {/* Book Cover Content */}
      <div className="flex flex-col h-full justify-between relative z-10 select-none">
        {/* Top Header Label */}
        <div className="flex items-center justify-between border-b border-white/20 pb-1.5 opacity-85">
          <span className="font-mono tracking-widest text-[7px] uppercase font-bold">Chai Reader</span>
          <span className="text-[6px] px-1 bg-white/20 rounded font-semibold uppercase">AI</span>
        </div>

        {/* Middle Core Title Area */}
        <div className="my-auto flex flex-col justify-center items-center text-center px-1">
          <h2 className={`${titleSizes[size]} font-serif font-semibold tracking-tight`}>
            {title}
          </h2>
          <div className="w-8 h-[2px] bg-amber-400 my-2 opacity-80" />
          <p className={`${authorSizes[size]} font-medium`}>
            {author}
          </p>
        </div>

        {/* Bottom Publisher Logo/Subtext */}
        <div className="flex items-end justify-between border-t border-white/20 pt-1.5 opacity-85 text-[7px]">
          <span className="font-sans uppercase tracking-wider font-semibold">Special Edition</span>
          <span className="italic">Vol. I</span>
        </div>
      </div>
    </div>
  );
}
