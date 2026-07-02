import React, { useState, useEffect, useRef } from "react";
import { X, Type, BookOpen, ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { Book } from "../data/books";

interface EReaderProps {
  isOpen: boolean;
  onClose: () => void;
  book?: Book;
}

type ReadTheme = "light" | "sepia" | "night";

export default function EReader({ isOpen, onClose, book }: EReaderProps) {
  const [theme, setTheme] = useState<ReadTheme>("sepia");
  const [fontSize, setFontSize] = useState<number>(16); // in px
  const [lineHeight, setLineHeight] = useState<"tight" | "normal" | "relaxed">("normal");
  const [currentChapter, setCurrentChapter] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Reset chapter when book changes
    setCurrentChapter(1);
    setScrollProgress(0);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [book, isOpen]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const totalScroll = scrollHeight - clientHeight;
    if (totalScroll > 0) {
      const progress = Math.round((scrollTop / totalScroll) * 100);
      setScrollProgress(progress);
    }
  };

  if (!isOpen || !book) return null;

  // Mock chapters contents
  const chapters = [
    {
      title: "Chapter 1: The Gathering Shadows",
      paragraphs: [
        "The streetlights were dim halos in the damp evening air, casting long, wavering shadows across the cobblestones. It had been raining for three days, a persistent, cold needle-mist that soaked through wool coats and chilled bones.",
        "Captain Arthur Vance stood under the iron awning of the Crown & Thistle, pulling his collar high against the breeze. On his plate, an untouched serving of scrambled eggs and dry sourdough toast had gone completely cold, but his eyes were fixed on the carriage across the lane.",
        "It was precisely 5:48 PM when the carriage door swung open. A figure in a dark cloak stepped down, carrying an leather-bound valise that Vance recognized instantly. It was the Zeeverse cipher. The conspiracy had finally arrived at his doorstep.",
        "Vance checked his pocket watch. In exactly twelve minutes, the city guards would rotate shifts at the East Gate, leaving a brief, fragile gap in the security grid. If he were to make his move, he had to do it now. The secrets locked inside that leather case could end the guild wars—or trigger an empire's collapse.",
        "He threw a few copper coins on the table, walked out into the rain, and let the shadows swallow him."
      ]
    },
    {
      title: "Chapter 2: The Cipher of Zeeverse",
      paragraphs: [
        "Inside the safe house, the air was warm with peat smoke and tallow candles. Vance carefully laid the leather case on the oak desk, his fingers tracing the brass clockwork mechanism locking the clasp. Opening it without the key was a fool's errand; one wrong turn of the gears, and acid vials inside would destroy the parchment.",
        "He needed a cryptographer, someone who wasn't bought by the Regent or intimidated by the guilds. That left only one name—the mysterious scholar known only as Oracle who vanished under the library fires three winters ago.",
        "Vance lit a cigarette and began studying the inscriptions on the case. They weren't in old Imperial nor the trader dialects. They were mathematical runes, representing stars and cycles. 'The past is rising,' he whispered, recalling the old prophecies. The connection between the lost civilization and current guild politics was no longer a theory; it was a physical threat."
      ]
    },
    {
      title: "Chapter 3: Dawn over the East Gate",
      paragraphs: [
        "The first light of morning broke in dusty shafts through the grimy windows. The cipher lay decoded, its contents written out on scraps of wrapping paper. It wasn't a list of names or troop locations, as the Captain had feared; it was a blueprint.",
        "An ancient engine lay dormant beneath the municipal reservoirs. A publishing technology pavilion designed from the first era—used not for books, but for writing destiny. If the guilds activated it, they could rewrite the history of the realm itself.",
        "Vance drew his revolver, checked the cylinders, and loaded six lead rounds. The tea was brewing in the corner, steam rising like incense. He poured a steaming mug, took a sip, and smiled. Death before breakfast was a messy business, but today, he was ready."
      ]
    }
  ];

  // Theme styling mapping
  const bgStyles = {
    light: "bg-white text-stone-900 border-stone-200",
    sepia: "bg-[#F4ECD8] text-[#433422] border-[#E4D5B8]",
    night: "bg-stone-900 text-stone-300 border-stone-800"
  };

  const lineHeights = {
    tight: "leading-relaxed",
    normal: "leading-loose",
    relaxed: "leading-[2.2]"
  };

  const currentChapterData = chapters[currentChapter - 1] || chapters[0];

  return (
    <div className={`fixed inset-0 z-50 flex flex-col ${theme === "night" ? "bg-stone-950" : "bg-stone-100"}`}>
      {/* Top Header Controls */}
      <header className={`px-4 py-3 flex items-center justify-between border-b shadow-sm ${
        theme === "night" ? "bg-stone-900 text-white border-stone-800" : "bg-white text-stone-800 border-stone-200"
      }`}>
        <div className="flex items-center gap-3">
          <BookOpen className="text-amber-600" size={20} />
          <div>
            <h1 className="font-semibold text-sm truncate max-w-[200px] sm:max-w-xs">{book.title}</h1>
            <p className={`text-[10px] ${theme === "night" ? "text-stone-400" : "text-stone-500"}`}>
              {book.authorName} • Chapter {currentChapter} of {chapters.length}
            </p>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Theme Selector */}
          <div className="flex bg-stone-100 dark:bg-stone-800 rounded-lg p-0.5 border border-stone-200 dark:border-stone-700">
            <button
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded-md text-xs font-semibold transition-colors ${
                theme === "light" ? "bg-white text-black shadow-xs" : "text-stone-500 hover:text-stone-800"
              }`}
              title="Light Mode"
            >
              <Sun size={14} />
            </button>
            <button
              onClick={() => setTheme("sepia")}
              className={`p-1.5 rounded-md text-xs font-semibold transition-colors ${
                theme === "sepia" ? "bg-[#FAF6F0] text-[#433422] shadow-xs" : "text-stone-500 hover:text-stone-800"
              }`}
              title="Sepia Mode"
            >
              <Type size={14} />
            </button>
            <button
              onClick={() => setTheme("night")}
              className={`p-1.5 rounded-md text-xs font-semibold transition-colors ${
                theme === "night" ? "bg-stone-950 text-stone-200 shadow-xs" : "text-stone-500 hover:text-stone-300"
              }`}
              title="Night Mode"
            >
              <Moon size={14} />
            </button>
          </div>

          {/* Font Sizes Buttons */}
          <div className="flex items-center border border-stone-200 dark:border-stone-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setFontSize(prev => Math.max(12, prev - 2))}
              className={`px-2 py-1.5 text-xs font-medium border-r border-stone-200 dark:border-stone-700 ${
                theme === "night" ? "bg-stone-850 hover:bg-stone-800" : "bg-stone-50 hover:bg-stone-100"
              }`}
              title="Decrease Font Size"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize(prev => Math.min(26, prev + 2))}
              className={`px-2 py-1.5 text-xs font-medium ${
                theme === "night" ? "bg-stone-850 hover:bg-stone-800" : "bg-stone-50 hover:bg-stone-100"
              }`}
              title="Increase Font Size"
            >
              A+
            </button>
          </div>

          {/* Line height */}
          <button
            onClick={() => {
              if (lineHeight === "tight") setLineHeight("normal");
              else if (lineHeight === "normal") setLineHeight("relaxed");
              else setLineHeight("tight");
            }}
            className={`p-1.5 border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 ${
              theme === "night" ? "text-stone-300 pointer-events-auto" : "text-stone-700"
            }`}
            title="Toggle Line Spacing"
          >
            <Type size={15} className="rotate-90" />
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-red-550 hover:text-white transition-colors ml-2"
          >
            <X size={20} />
          </button>
        </div>
      </header>

      {/* Main E-Reader Text Pane */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className={`flex-1 overflow-y-auto py-12 px-6 sm:px-12 flex justify-center transition-colors duration-300 ${bgStyles[theme]}`}
      >
        <article className="w-full max-w-2xl flex flex-col">
          {/* Chapter header */}
          <div className="border-b border-current/10 pb-4 mb-8 text-center">
            <h2 className="text-xs uppercase tracking-widest opacity-60 font-semibold mb-2">Chai Reader AI E-Book</h2>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">{currentChapterData.title}</h1>
          </div>

          {/* Paragraphs */}
          <div 
            className={`font-serif text-justify ${lineHeights[lineHeight]} space-y-6`}
            style={{ fontSize: `${fontSize}px` }}
          >
            {currentChapterData.paragraphs.map((p, idx) => (
              <p key={idx} className="indent-8 first:indent-0">
                {p}
              </p>
            ))}
          </div>

          {/* Back/Next buttons at document bottom */}
          <div className="flex items-center justify-between border-t border-current/10 mt-16 pt-8 pb-12">
            <button
              onClick={() => {
                if (currentChapter > 1) {
                  setCurrentChapter(prev => prev - 1);
                  if (containerRef.current) containerRef.current.scrollTop = 0;
                }
              }}
              disabled={currentChapter === 1}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-semibold transition-all ${
                theme === "night"
                  ? "border-stone-850 hover:bg-stone-850 disabled:opacity-30"
                  : "border-stone-300 hover:bg-stone-200/50 disabled:opacity-30"
              }`}
            >
              <ChevronLeft size={16} /> Previous Chapter
            </button>
            <button
              onClick={() => {
                if (currentChapter < chapters.length) {
                  setCurrentChapter(prev => prev + 1);
                  if (containerRef.current) containerRef.current.scrollTop = 0;
                }
              }}
              disabled={currentChapter === chapters.length}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-semibold transition-all ${
                theme === "night"
                  ? "border-stone-850 hover:bg-stone-850 disabled:opacity-30"
                  : "border-stone-300 hover:bg-stone-200/50 disabled:opacity-30"
              }`}
            >
              Next Chapter <ChevronRight size={16} />
            </button>
          </div>
        </article>
      </div>

      {/* Progress Bar Footer */}
      <footer className={`px-4 py-2 text-xs flex items-center justify-between border-t select-none ${
        theme === "night" ? "bg-stone-900 text-stone-400 border-stone-800" : "bg-white text-stone-500 border-stone-200"
      }`}>
        <span>Chapter {currentChapter} Progress: {scrollProgress}%</span>
        <div className="flex-1 max-w-[200px] h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full mx-4 overflow-hidden">
          <div 
            className="h-full bg-amber-500 rounded-full transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
        <span>Print Length: {book.printLength} pages</span>
      </footer>
    </div>
  );
}
