export interface Review {
  id: string;
  reviewerName: string;
  avatarColor: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Book {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  category: string;
  tags: string[];
  themeColor: string; // Tailwind gradient starting color or full class
  coverStyle: {
    bgGradient: string;
    textLight: boolean;
    pattern?: string;
  };
  description: string;
  publisher: string;
  publicationDate: string;
  language: string;
  printLength: number;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  featured?: boolean;
  price: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface Author {
  id: string;
  name: string;
  tag: string;
  avatarColor: string;
  photoUrl: string;
  bio: string;
  booksCount: number;
  rating: number;
}

export const authors: Author[] = [
  {
    id: "jk-rowling",
    name: "J.K. Rowling",
    tag: "Classic",
    avatarColor: "from-purple-500 to-indigo-600",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    bio: "Joanne Rowling is a British author, philanthropist, film producer, and screenwriter. She is best known for writing the Harry Potter fantasy series, which has won multiple awards and sold more than 600 million copies worldwide. Rowling's storytelling blends classic folklore elements with modern social dynamics, creating worlds that captivate readers of all ages.",
    booksCount: 12,
    rating: 4.8
  },
  {
    id: "zeeversevault",
    name: "ZeeverseVault",
    tag: "Trending",
    avatarColor: "from-blue-500 to-cyan-500",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    bio: "ZeeverseVault is an emergent science-fiction and fantasy writer known for intricate world-building and psychological depth. Their debut novel, Death before Breakfast, has taken the literary world by storm, blending classic noir tension with historical urban mystery settings.",
    booksCount: 4,
    rating: 4.9
  },
  {
    id: "morgan-housel",
    name: "Morgan Housel",
    tag: "Bestseller",
    avatarColor: "from-amber-500 to-orange-600",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Morgan Housel is a partner at Collaborative Fund and a former columnist at The Motley Fool and The Wall Street Journal. He is a two-time winner of the Best in Business Award from the Society of American Business Editors and Writers, and winner of the New York Times Sidney Award.",
    booksCount: 2,
    rating: 4.7
  },
  {
    id: "arundhati-roy",
    name: "Arundhati Roy",
    tag: "Classic",
    avatarColor: "from-rose-500 to-red-600",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    bio: "Suzanna Arundhati Roy is an Indian author best known for her novel The God of Small Things, which won the Booker Prize in 1997 and became the best-selling book by a non-expatriate Indian author. She is also a political activist involved in human rights and environmental causes.",
    booksCount: 6,
    rating: 4.6
  },
  {
    id: "chetan-bhagat",
    name: "Chetan Bhagat",
    tag: "Popular",
    avatarColor: "from-emerald-500 to-green-600",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    bio: "Chetan Bhagat is an Indian author and columnist. He was included in Time magazine's list of World's 100 Most Influential People in 2010. Bhagat writes comedy-drama novels about young urban middle-class Indians, many of which have been adapted into successful Bollywood movies.",
    booksCount: 10,
    rating: 4.2
  }
];

export const books: Book[] = [
  // ===== CRIME FICTION =====
  {
    id: "death-before-breakfast",
    title: "Death before Breakfast",
    authorId: "zeeversevault",
    authorName: "ZeeverseVault",
    category: "Crime Fiction",
    tags: ["Mysterious", "Noir Thriller", "Historical Fiction", "Crime"],
    themeColor: "from-slate-900 to-slate-700",
    coverStyle: {
      bgGradient: "from-slate-900 via-indigo-950 to-slate-900",
      textLight: true,
      pattern: "lines"
    },
    description: "In the shadow of a changing city, a detective is pulled into a conspiracy that begins over an untouched plate of eggs. 'Death before Breakfast' takes you through a labyrinth of secrets, corrupt politicians, and ancient guilds fighting for control of the metropolis. As the clock ticks toward dawn, every decision could be his last. Can he uncover the truth before the final bell rings?",
    publisher: "Ailaysa Publishing",
    publicationDate: "21 December 2025",
    language: "English",
    printLength: 160,
    rating: 4.9,
    reviewsCount: 142,
    price: 12.99,
    featured: true,
    reviews: [
      {
        id: "rev1",
        reviewerName: "Vinuja S.",
        avatarColor: "bg-blue-600",
        rating: 5,
        date: "2 Days ago",
        comment: "This book kept me up all night! The atmosphere is thick enough to cut with a knife. The dialogue snaps and the pacing is relentless. ZeeverseVault has created a classic noir masterpiece that feels entirely fresh."
      },
      {
        id: "rev2",
        reviewerName: "David K.",
        avatarColor: "bg-emerald-600",
        rating: 5,
        date: "1 Week ago",
        comment: "An incredible debut. The historical setting is beautifully researched and described, making you feel the damp chill of the cobblestone streets. I can't wait for the sequel!"
      },
      {
        id: "rev3",
        reviewerName: "Meera Nair",
        avatarColor: "bg-indigo-600",
        rating: 4,
        date: "3 Weeks ago",
        comment: "A solid crime fiction thriller. The characters are complex, and the twist in Chapter 14 took me completely by surprise. Highly recommended for fans of Sherlock Holmes and modern detective fiction alike."
      }
    ]
  },
  {
    id: "cuckoos-calling",
    title: "The Cuckoo's Calling",
    authorId: "jk-rowling",
    authorName: "J.K. Rowling",
    category: "Crime Fiction",
    tags: ["Mystery", "Detective", "Thriller"],
    themeColor: "from-emerald-950 to-emerald-800",
    coverStyle: {
      bgGradient: "from-emerald-950 via-teal-900 to-emerald-950",
      textLight: true,
      pattern: "waves"
    },
    description: "A brilliant mystery in a classic detective novel tradition, introducing Cormoran Strike. When a troubled model falls to her death from a snow-covered Mayfair balcony, it is assumed that she has committed suicide. However, her brother has his doubts, and employs private investigator Cormoran Strike to look into the case.",
    publisher: "Sphere Books",
    publicationDate: "04 April 2013",
    language: "English",
    printLength: 450,
    rating: 4.5,
    reviewsCount: 928,
    price: 15.99,
    reviews: [
      {
        id: "rev-cc1",
        reviewerName: "John Watson",
        avatarColor: "bg-teal-600",
        rating: 5,
        date: "1 Year ago",
        comment: "Classic private investigator vibe! Strike is an incredibly memorable protagonist, and London is painted beautifully. Excellent read."
      }
    ]
  },
  {
    id: "silkworm",
    title: "The Silkworm",
    authorId: "jk-rowling",
    authorName: "J.K. Rowling",
    category: "Crime Fiction",
    tags: ["Mystery", "Detective", "Psychological"],
    themeColor: "from-violet-950 to-purple-900",
    coverStyle: {
      bgGradient: "from-violet-950 via-purple-900 to-violet-950",
      textLight: true,
      pattern: "dots"
    },
    description: "When novelist Owen Quine goes missing, his wife calls in private detective Cormoran Strike. But Strike soon discovers that Quine had just completed a manuscript with savage, vicious portrayals of almost everyone he knew. When Quine is found brutally murdered in a way that mirrors the plot of his own novel, Strike must navigate a world of jealousy, ambition, and literary disdain.",
    publisher: "Sphere Books",
    publicationDate: "19 June 2014",
    language: "English",
    printLength: 455,
    rating: 4.4,
    reviewsCount: 712,
    price: 14.99,
    reviews: [
      {
        id: "rev-sw1",
        reviewerName: "Patricia M.",
        avatarColor: "bg-violet-600",
        rating: 5,
        date: "8 Months ago",
        comment: "Even better than the first! The literary world setting adds a fantastic layer of intrigue. Galbraith / Rowling at her absolute best."
      }
    ]
  },
  {
    id: "gone-girl",
    title: "Gone Girl",
    authorId: "chetan-bhagat",
    authorName: "Gillian Flynn",
    category: "Crime Fiction",
    tags: ["Psychological Thriller", "Mystery", "Bestseller"],
    themeColor: "from-red-950 to-rose-900",
    coverStyle: {
      bgGradient: "from-red-950 via-rose-900 to-red-950",
      textLight: true,
      pattern: "lines"
    },
    description: "On the morning of Nick and Amy Dunne's fifth wedding anniversary, Amy mysteriously disappears. The police suspect Nick. Amy's diary reveals a chilling portrait of their marriage. Every question leads to more questions, and the truth is far more twisted than anyone could imagine. A twisty, deceptive thriller.",
    publisher: "Crown Publishing",
    publicationDate: "05 June 2012",
    language: "English",
    printLength: 432,
    rating: 4.3,
    reviewsCount: 5821,
    price: 13.99,
    reviews: [
      {
        id: "rev-gg1",
        reviewerName: "Sarah L.",
        avatarColor: "bg-rose-600",
        rating: 5,
        date: "2 Years ago",
        comment: "One of the most gripping thrillers I've ever read. The dual narrative is masterfully done. Could not put it down."
      },
      {
        id: "rev-gg2",
        reviewerName: "Mike T.",
        avatarColor: "bg-gray-600",
        rating: 4,
        date: "1 Year ago",
        comment: "Clever, dark, and deeply unsettling. Flynn is a brilliant storyteller. The ending will stay with you for weeks."
      }
    ]
  },
  {
    id: "girl-with-dragon-tattoo",
    title: "The Girl with the Dragon Tattoo",
    authorId: "arundhati-roy",
    authorName: "Stieg Larsson",
    category: "Crime Fiction",
    tags: ["Nordic Noir", "Thriller", "Mystery"],
    themeColor: "from-zinc-900 to-zinc-700",
    coverStyle: {
      bgGradient: "from-zinc-900 via-slate-800 to-zinc-900",
      textLight: true,
      pattern: "grid"
    },
    description: "Harriet Vanger disappeared forty years ago from the remote island estate of her powerful family. Her elderly uncle, Henrik Vanger, hires disgraced journalist Mikael Blomkvist and brilliant hacker Lisbeth Salander to investigate. Together they unearth decades of family secrets and shocking violence in this gripping Scandinavian crime masterpiece.",
    publisher: "Norstedts Förlag",
    publicationDate: "2005",
    language: "English",
    printLength: 672,
    rating: 4.6,
    reviewsCount: 8943,
    price: 16.99,
    reviews: [
      {
        id: "rev-gdt1",
        reviewerName: "Anna K.",
        avatarColor: "bg-zinc-600",
        rating: 5,
        date: "3 Years ago",
        comment: "Absolutely riveting. Lisbeth Salander is one of the most compelling characters in modern crime fiction. A slow burn that pays off magnificently."
      }
    ]
  },
  {
    id: "mystery-nile",
    title: "Death on the Nile",
    authorId: "arundhati-roy",
    authorName: "Agatha Christie",
    category: "Crime Fiction",
    tags: ["Classic Mystery", "Whodunit", "Detective"],
    themeColor: "from-amber-900 to-amber-700",
    coverStyle: {
      bgGradient: "from-amber-900 via-yellow-800 to-amber-900",
      textLight: true,
      pattern: "stars"
    },
    description: "When the body of a beautiful heiress is found on a luxury steamer sailing the Nile, suspicion falls on many of the colourful passengers aboard. Only the fastidious Hercule Poirot can unravel this complex web of jealousy, greed, and love in one of Christie's most celebrated mysteries.",
    publisher: "Collins Crime Club",
    publicationDate: "01 November 1937",
    language: "English",
    printLength: 288,
    rating: 4.7,
    reviewsCount: 3241,
    price: 10.99,
    reviews: [
      {
        id: "rev-dn1",
        reviewerName: "Eleanor R.",
        avatarColor: "bg-amber-600",
        rating: 5,
        date: "5 Months ago",
        comment: "Christie at her peak. The setting is gorgeous, the plot is ingenious, and Poirot's deductions are spectacularly satisfying."
      }
    ]
  },

  // ===== NON-FICTION BOOKS =====
  {
    id: "sapiens",
    title: "Sapiens: A Brief History of Humankind",
    authorId: "arundhati-roy",
    authorName: "Yuval Noah Harari",
    category: "Non Fiction",
    tags: ["History", "Anthropology", "Bestseller"],
    themeColor: "from-amber-950 to-yellow-900",
    coverStyle: {
      bgGradient: "from-amber-950 via-orange-950 to-yellow-950",
      textLight: true,
      pattern: "dots"
    },
    description: "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be 'human.'",
    publisher: "Harper",
    publicationDate: "04 September 2014",
    language: "English",
    printLength: 443,
    rating: 4.8,
    reviewsCount: 8931,
    price: 18.99,
    reviews: [
      {
        id: "rev-sap1",
        reviewerName: "Dr. Raj M.",
        avatarColor: "bg-amber-700",
        rating: 5,
        date: "1 Year ago",
        comment: "A sweeping, ambitious overview of human history that challenges everything you thought you knew. Harari writes with clarity and wit."
      },
      {
        id: "rev-sap2",
        reviewerName: "Priya K.",
        avatarColor: "bg-orange-600",
        rating: 5,
        date: "8 Months ago",
        comment: "Mind-expanding and beautifully written. This book fundamentally changed how I think about money, religion, and human society."
      }
    ]
  },
  {
    id: "educated",
    title: "Educated",
    authorId: "arundhati-roy",
    authorName: "Tara Westover",
    category: "Non Fiction",
    tags: ["Memoir", "Education", "Bestseller"],
    themeColor: "from-sky-950 to-blue-900",
    coverStyle: {
      bgGradient: "from-sky-950 via-blue-900 to-sky-950",
      textLight: true,
      pattern: "waves"
    },
    description: "A memoir by Tara Westover about how she grew up in a survivalist family in Idaho, never attended school, and eventually earned a PhD from Cambridge University. A story of self-invention, the hunger for knowledge, and the courage to reject the world you were raised in for a larger one.",
    publisher: "Random House",
    publicationDate: "20 February 2018",
    language: "English",
    printLength: 334,
    rating: 4.7,
    reviewsCount: 11203,
    price: 15.99,
    reviews: [
      {
        id: "rev-edu1",
        reviewerName: "Maya S.",
        avatarColor: "bg-sky-600",
        rating: 5,
        date: "2 Years ago",
        comment: "Absolutely extraordinary. One of the most powerful memoirs I've ever read. Tara's resilience and intellectual hunger are deeply inspiring."
      }
    ]
  },
  {
    id: "becoming",
    title: "Becoming",
    authorId: "morgan-housel",
    authorName: "Michelle Obama",
    category: "Non Fiction",
    tags: ["Memoir", "Biography", "Inspirational"],
    themeColor: "from-fuchsia-950 to-purple-900",
    coverStyle: {
      bgGradient: "from-fuchsia-950 via-purple-900 to-fuchsia-950",
      textLight: true,
      pattern: "circles"
    },
    description: "In her memoir, Becoming, Michelle Obama invites readers into her world, chronicling the experiences that have shaped her—from her childhood on the South Side of Chicago to her years as an executive balancing the demands of motherhood and work, to her time spent at the world's most famous address.",
    publisher: "Crown Publishing",
    publicationDate: "13 November 2018",
    language: "English",
    printLength: 426,
    rating: 4.9,
    reviewsCount: 32814,
    price: 17.99,
    reviews: [
      {
        id: "rev-bec1",
        reviewerName: "Lisa J.",
        avatarColor: "bg-fuchsia-600",
        rating: 5,
        date: "3 Years ago",
        comment: "Michelle Obama's voice is warm, honest, and powerful. This book made me laugh and cry. A truly inspiring life story."
      }
    ]
  },
  {
    id: "brief-answers-questions",
    title: "Brief Answers to the Big Questions",
    authorId: "zeeversevault",
    authorName: "Stephen Hawking",
    category: "Non Fiction",
    tags: ["Science", "Philosophy", "Physics"],
    themeColor: "from-slate-900 to-blue-950",
    coverStyle: {
      bgGradient: "from-slate-900 via-blue-950 to-slate-900",
      textLight: true,
      pattern: "stars"
    },
    description: "Stephen Hawking was the most celebrated scientist of his generation. In his final book, he addresses the most important questions facing us. Is there a God? How did it all begin? Can we predict the future? What is inside a black hole? Is there other intelligent life in the universe? Will artificial intelligence outsmart us?",
    publisher: "John Murray",
    publicationDate: "16 October 2018",
    language: "English",
    printLength: 256,
    rating: 4.6,
    reviewsCount: 4521,
    price: 19.99,
    reviews: [
      {
        id: "rev-bf1",
        reviewerName: "Dr. Anil P.",
        avatarColor: "bg-blue-700",
        rating: 5,
        date: "4 Years ago",
        comment: "A beautiful parting gift from the greatest mind of our time. Hawking's clarity and optimism shine through every page."
      }
    ]
  },
  {
    id: "the-body",
    title: "The Body: A Guide for Occupants",
    authorId: "chetan-bhagat",
    authorName: "Bill Bryson",
    category: "Non Fiction",
    tags: ["Science", "Biology", "Health"],
    themeColor: "from-teal-950 to-cyan-900",
    coverStyle: {
      bgGradient: "from-teal-950 via-cyan-900 to-teal-950",
      textLight: true,
      pattern: "dots"
    },
    description: "Bill Bryson, bestselling author of A Short History of Nearly Everything, turns his attention to the most extraordinary thing in the known universe: the human body. With his trademark wit, Bryson conducts a head-to-toe tour of our physical selves, illuminating the marvels we contain.",
    publisher: "Doubleday",
    publicationDate: "03 October 2019",
    language: "English",
    printLength: 449,
    rating: 4.5,
    reviewsCount: 2182,
    price: 21.99,
    reviews: [
      {
        id: "rev-tb1",
        reviewerName: "Dr. Sonia R.",
        avatarColor: "bg-teal-600",
        rating: 5,
        date: "2 Years ago",
        comment: "Informative, funny, and consistently surprising. Bryson makes the complexity of the human body utterly fascinating."
      }
    ]
  },

  // ===== ACADEMICS =====
  {
    id: "brief-history-of-time",
    title: "A Brief History of Time",
    authorId: "zeeversevault",
    authorName: "Stephen Hawking",
    category: "Academics",
    tags: ["Physics", "Cosmology", "Science"],
    themeColor: "from-purple-950 to-indigo-950",
    coverStyle: {
      bgGradient: "from-purple-950 via-indigo-950 to-black",
      textLight: true,
      pattern: "stars"
    },
    description: "Stephen Hawking's phenomenal, multimillion-copy bestseller, A Brief History of Time, is a landmark volume in scientific writing. Guided by a star in the cosmos of physics, we are taken to the frontier of astrophysics, from the origins of the universe to the secrets of black holes and the mysteries of time.",
    publisher: "Bantam Books",
    publicationDate: "01 April 1988",
    language: "English",
    printLength: 256,
    rating: 4.8,
    reviewsCount: 3982,
    price: 17.99,
    reviews: [
      {
        id: "rev-bht1",
        reviewerName: "Prof. Rajan V.",
        avatarColor: "bg-purple-700",
        rating: 5,
        date: "5 Years ago",
        comment: "Hawking's magnum opus for the general reader. Explains black holes, the Big Bang and the nature of time with remarkable clarity."
      }
    ]
  },
  {
    id: "thinking-fast-slow",
    title: "Thinking, Fast and Slow",
    authorId: "morgan-housel",
    authorName: "Daniel Kahneman",
    category: "Academics",
    tags: ["Psychology", "Behavioral Economics", "Cognition"],
    themeColor: "from-teal-950 to-green-950",
    coverStyle: {
      bgGradient: "from-teal-950 via-green-900 to-teal-950",
      textLight: true,
      pattern: "waves"
    },
    description: "In the international bestseller, Thinking, Fast and Slow, Daniel Kahneman takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think. System 1 is fast, intuitive, and emotional; System 2 is slower, more deliberative, and more logical.",
    publisher: "Farrar, Straus and Giroux",
    publicationDate: "25 October 2011",
    language: "English",
    printLength: 499,
    rating: 4.7,
    reviewsCount: 12341,
    price: 19.99,
    reviews: [
      {
        id: "rev-tfs1",
        reviewerName: "Prof. Ananya T.",
        avatarColor: "bg-teal-700",
        rating: 5,
        date: "3 Years ago",
        comment: "This is the psychology book to end all psychology books. Kahneman's insights into cognitive biases are profound and immediately applicable to daily life."
      },
      {
        id: "rev-tfs2",
        reviewerName: "Vikram S.",
        avatarColor: "bg-green-700",
        rating: 4,
        date: "2 Years ago",
        comment: "Dense but extraordinarily rewarding. A must-read for anyone interested in how the human mind actually works."
      }
    ]
  },
  {
    id: "origin-species",
    title: "On the Origin of Species",
    authorId: "arundhati-roy",
    authorName: "Charles Darwin",
    category: "Academics",
    tags: ["Biology", "Evolution", "Science", "Classic"],
    themeColor: "from-lime-900 to-green-950",
    coverStyle: {
      bgGradient: "from-lime-900 via-green-950 to-lime-900",
      textLight: true,
      pattern: "leaves"
    },
    description: "Darwin's On the Origin of Species, published in 1859, is one of the most influential works in the history of science. It introduced the scientific theory that populations evolve over the course of generations through a process of natural selection, profoundly challenging the prevailing view of fixed species.",
    publisher: "John Murray",
    publicationDate: "24 November 1859",
    language: "English",
    printLength: 502,
    rating: 4.5,
    reviewsCount: 1823,
    price: 12.99,
    reviews: [
      {
        id: "rev-os1",
        reviewerName: "Dr. Priya M.",
        avatarColor: "bg-lime-700",
        rating: 5,
        date: "2 Years ago",
        comment: "The book that changed everything. Darwin's careful observations and methodical arguments are still compelling reading 160 years later."
      }
    ]
  },
  {
    id: "republic-plato",
    title: "The Republic",
    authorId: "arundhati-roy",
    authorName: "Plato",
    category: "Academics",
    tags: ["Philosophy", "Political Science", "Ethics"],
    themeColor: "from-stone-800 to-stone-600",
    coverStyle: {
      bgGradient: "from-stone-800 via-stone-700 to-stone-800",
      textLight: true,
      pattern: "grid"
    },
    description: "Plato's Republic is the most influential philosophical work ever written. It covers a breathtaking range of topics—justice, virtue, democracy, tyranny, the nature of knowledge, the soul, and the ideal state—through a series of brilliant dialogues featuring Socrates.",
    publisher: "Oxford University Press",
    publicationDate: "380 BC (Modern Edition 1994)",
    language: "English",
    printLength: 416,
    rating: 4.4,
    reviewsCount: 4312,
    price: 11.99,
    reviews: [
      {
        id: "rev-rep1",
        reviewerName: "Krishnan A.",
        avatarColor: "bg-stone-600",
        rating: 5,
        date: "1 Year ago",
        comment: "The foundational text of Western philosophy. Reading it was a transformative intellectual experience. The allegory of the cave alone is worth the price."
      }
    ]
  },
  {
    id: "cosmos-sagan",
    title: "Cosmos",
    authorId: "zeeversevault",
    authorName: "Carl Sagan",
    category: "Academics",
    tags: ["Astronomy", "Science", "Cosmology"],
    themeColor: "from-indigo-950 to-blue-950",
    coverStyle: {
      bgGradient: "from-indigo-950 via-blue-950 to-black",
      textLight: true,
      pattern: "stars"
    },
    description: "Cosmos is one of the bestselling science books of all time. In clear-eyed prose, Carl Sagan explains the matters of the universe—stars, planets, galaxies, the origin of life—with an infectious enthusiasm and wonder. It is a story of our cosmic heritage and our place in the universe.",
    publisher: "Random House",
    publicationDate: "12 October 1980",
    language: "English",
    printLength: 365,
    rating: 4.9,
    reviewsCount: 6721,
    price: 16.99,
    reviews: [
      {
        id: "rev-cos1",
        reviewerName: "Tanvir A.",
        avatarColor: "bg-indigo-700",
        rating: 5,
        date: "4 Years ago",
        comment: "Sagan writes with the passion of a poet and the precision of a scientist. This book will make you feel small and vast at the same time."
      }
    ]
  },

  // ===== BUSINESS =====
  {
    id: "the-psychology-of-money",
    title: "The Psychology of Money",
    authorId: "morgan-housel",
    authorName: "Morgan Housel",
    category: "Business",
    tags: ["Bestseller", "Finance", "Mindset", "Self help"],
    themeColor: "from-amber-800 to-amber-950",
    coverStyle: {
      bgGradient: "from-amber-900 via-amber-950 to-stone-900",
      textLight: true,
      pattern: "circles"
    },
    description: "Doing well with money isn't necessarily about what you know. It's about how you behave. And behavior is hard to teach, even to really smart people. Money—investing, personal finance, and business decisions—is typically taught as a math-based field, where data and formulas tell us exactly what to do. But in the real world people don't make financial decisions on a spreadsheet.",
    publisher: "Harriman House",
    publicationDate: "08 September 2020",
    language: "English",
    printLength: 252,
    rating: 4.7,
    reviewsCount: 3824,
    price: 14.99,
    reviews: [
      {
        id: "rev-pm1",
        reviewerName: "Alex Mercer",
        avatarColor: "bg-orange-500",
        rating: 5,
        date: "2 Months ago",
        comment: "This is hands-down the best money book I have ever read. It doesn't focus on charts or stocks, but rather how we think about wealth, greed, and happiness. Crucial reading for anyone."
      },
      {
        id: "rev-pm2",
        reviewerName: "Sarah Peterson",
        avatarColor: "bg-blue-500",
        rating: 5,
        date: "3 Months ago",
        comment: "Housel writes with massive clarity. The stories are short, highly engaging, and convey lessons that stick with you long after you close the book."
      }
    ]
  },
  {
    id: "the-richest-man-in-babylon",
    title: "The Richest Man in Babylon",
    authorId: "morgan-housel",
    authorName: "George S. Clason",
    category: "Business",
    tags: ["Classic", "Finance", "Wisdom"],
    themeColor: "from-yellow-800 to-yellow-950",
    coverStyle: {
      bgGradient: "from-yellow-700 via-yellow-900 to-yellow-950",
      textLight: true,
      pattern: "lines"
    },
    description: "Beloved by millions, this classic book holds the key to all you desire and everything you wish to accomplish. This is the book that reveals the secret to personal wealth. Countless readers have been helped by the famous 'Babylonian parables,' hailed as the greatest of all inspirational works on the subject of thrift, financial planning, and personal wealth.",
    publisher: "Hawthorn Books",
    publicationDate: "1926",
    language: "English",
    printLength: 144,
    rating: 4.8,
    reviewsCount: 1982,
    price: 9.99,
    reviews: [
      {
        id: "rev-rm1",
        reviewerName: "Pranav J.",
        avatarColor: "bg-amber-600",
        rating: 5,
        date: "1 Month ago",
        comment: "Simple, timeless advice. The core rules of paying yourself first and investing wisely are taught as engaging stories. Must read for teenagers and adults."
      }
    ]
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    authorId: "chetan-bhagat",
    authorName: "Peter Thiel",
    category: "Business",
    tags: ["Startups", "Innovation", "Entrepreneurship"],
    themeColor: "from-blue-950 to-sky-850",
    coverStyle: {
      bgGradient: "from-blue-950 via-sky-950 to-blue-950",
      textLight: true,
      pattern: "grid"
    },
    description: "The next Bill Gates will not build an operating system. The next Larry Page or Sergey Brin won't make a search engine. If you are copying these guys, you aren't learning from them. Peter Thiel's contrarian case that doing something genuinely new is the way to create and capture value.",
    publisher: "Crown Business",
    publicationDate: "16 September 2014",
    language: "English",
    printLength: 224,
    rating: 4.5,
    reviewsCount: 4518,
    price: 16.99,
    reviews: [
      {
        id: "rev-zt1",
        reviewerName: "Arjun K.",
        avatarColor: "bg-blue-700",
        rating: 5,
        date: "3 Years ago",
        comment: "Thiel's contrarian philosophy is genuinely mind-bending. Required reading for every aspiring entrepreneur."
      }
    ]
  },
  {
    id: "good-to-great",
    title: "Good to Great",
    authorId: "chetan-bhagat",
    authorName: "Jim Collins",
    category: "Business",
    tags: ["Management", "Leadership", "Strategy"],
    themeColor: "from-green-900 to-emerald-950",
    coverStyle: {
      bgGradient: "from-green-900 via-emerald-950 to-green-900",
      textLight: true,
      pattern: "lines"
    },
    description: "Jim Collins asks: can a good company become a great one, and if so, how? After a five-year research project, Collins concludes that good is the enemy of great. And that the vast majority of companies never become great, precisely because the vast majority become quite good—and that is their main problem.",
    publisher: "HarperBusiness",
    publicationDate: "16 October 2001",
    language: "English",
    printLength: 320,
    rating: 4.6,
    reviewsCount: 6287,
    price: 18.99,
    reviews: [
      {
        id: "rev-gtg1",
        reviewerName: "Neha M.",
        avatarColor: "bg-green-700",
        rating: 5,
        date: "2 Years ago",
        comment: "An indispensable business book. Collins' research is rigorous and the concepts like 'hedgehog concept' and 'level 5 leadership' are genuinely illuminating."
      }
    ]
  },
  {
    id: "lean-startup",
    title: "The Lean Startup",
    authorId: "zeeversevault",
    authorName: "Eric Ries",
    category: "Business",
    tags: ["Startups", "Agile", "Innovation"],
    themeColor: "from-orange-950 to-red-900",
    coverStyle: {
      bgGradient: "from-orange-950 via-red-900 to-orange-950",
      textLight: true,
      pattern: "circles"
    },
    description: "Most startups fail. But many of those failures are preventable. The Lean Startup is a new approach being adopted across the globe, changing the way companies are built and new products are launched. Eric Ries's methodology helps entrepreneurs and business leaders maximize their chances of building a successful venture.",
    publisher: "Crown Business",
    publicationDate: "13 September 2011",
    language: "English",
    printLength: 336,
    rating: 4.4,
    reviewsCount: 7823,
    price: 15.99,
    reviews: [
      {
        id: "rev-ls1",
        reviewerName: "Startup Founder",
        avatarColor: "bg-orange-600",
        rating: 5,
        date: "4 Years ago",
        comment: "Changed my entire approach to product development. The 'build-measure-learn' loop is now a core part of my team's workflow."
      }
    ]
  },

  // ===== TECH BOOKS =====
  {
    id: "clean-code",
    title: "Clean Code",
    authorId: "zeeversevault",
    authorName: "Robert C. Martin",
    category: "Tech",
    tags: ["Programming", "Software Craftsmanship", "Professional Development"],
    themeColor: "from-stone-900 to-stone-700",
    coverStyle: {
      bgGradient: "from-stone-900 via-neutral-850 to-stone-900",
      textLight: true,
      pattern: "grid"
    },
    description: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. But it doesn't have to be that way. Noted software expert Robert C. Martin presents a revolutionary paradigm with Clean Code: A Handbook of Agile Software Craftsmanship.",
    publisher: "Prentice Hall",
    publicationDate: "01 August 2008",
    language: "English",
    printLength: 464,
    rating: 4.7,
    reviewsCount: 1422,
    price: 39.99,
    reviews: [
      {
        id: "rev-cc-tech1",
        reviewerName: "Dev Kumar",
        avatarColor: "bg-stone-600",
        rating: 5,
        date: "3 Years ago",
        comment: "Uncle Bob's book fundamentally changed how I write code. Every software developer should be required to read this before they write a single line of professional code."
      }
    ]
  },
  {
    id: "design-patterns",
    title: "Design Patterns",
    authorId: "zeeversevault",
    authorName: "Erich Gamma",
    category: "Tech",
    tags: ["Programming", "Architecture"],
    themeColor: "from-indigo-950 to-indigo-900",
    coverStyle: {
      bgGradient: "from-indigo-950 via-neutral-900 to-indigo-950",
      textLight: true,
      pattern: "lines"
    },
    description: "Capturing a wealth of experience about the design of object-oriented software, four top-notch designers present a catalog of simple and succinct solutions to commonly occurring design problems. Previously undocumented, these 23 patterns allow designers to create more flexible, elegant, and ultimately reusable designs.",
    publisher: "Addison-Wesley",
    publicationDate: "31 October 1994",
    language: "English",
    printLength: 395,
    rating: 4.6,
    reviewsCount: 789,
    price: 49.99,
    reviews: [
      {
        id: "rev-dp1",
        reviewerName: "Architect Sam",
        avatarColor: "bg-indigo-600",
        rating: 5,
        date: "5 Years ago",
        comment: "The Gang of Four book is still as relevant as ever. Every pattern in here solves a real problem you will face as a software architect."
      }
    ]
  },
  {
    id: "pragmatic-programmer",
    title: "The Pragmatic Programmer",
    authorId: "chetan-bhagat",
    authorName: "David Thomas & Andrew Hunt",
    category: "Tech",
    tags: ["Programming", "Career", "Best Practices"],
    themeColor: "from-cyan-950 to-blue-900",
    coverStyle: {
      bgGradient: "from-cyan-950 via-blue-900 to-cyan-950",
      textLight: true,
      pattern: "grid"
    },
    description: "The Pragmatic Programmer is one of those rare tech books you'll read, re-read, and read again over the years. Whether you're new to the field or an experienced practitioner, you'll come away with fresh insights each and every time. Dave Thomas and Andy Hunt wrote the first edition of this influential book in 1999.",
    publisher: "Addison-Wesley",
    publicationDate: "13 August 2019",
    language: "English",
    printLength: 352,
    rating: 4.8,
    reviewsCount: 2134,
    price: 44.99,
    reviews: [
      {
        id: "rev-pp1",
        reviewerName: "CTO Dev",
        avatarColor: "bg-cyan-600",
        rating: 5,
        date: "2 Years ago",
        comment: "A timeless collection of wisdom for software developers. Read the 20th anniversary edition. Every tip and trick in here has been battle-tested."
      }
    ]
  },
  {
    id: "you-dont-know-js",
    title: "You Don't Know JS Yet",
    authorId: "zeeversevault",
    authorName: "Kyle Simpson",
    category: "Tech",
    tags: ["JavaScript", "Web Development", "Programming"],
    themeColor: "from-yellow-900 to-amber-950",
    coverStyle: {
      bgGradient: "from-yellow-900 via-amber-950 to-yellow-900",
      textLight: true,
      pattern: "circles"
    },
    description: "No matter how much time you've spent with JavaScript, odds are you don't really understand the language. As part of the 'You Don't Know JS' series, this book dives deep into the core mechanisms of the JavaScript language. This thorough second edition covers the get going with JavaScript fundamentals.",
    publisher: "O'Reilly Media",
    publicationDate: "15 January 2020",
    language: "English",
    printLength: 276,
    rating: 4.5,
    reviewsCount: 1823,
    price: 34.99,
    reviews: [
      {
        id: "rev-ydkjs1",
        reviewerName: "Frontend Dev",
        avatarColor: "bg-yellow-600",
        rating: 5,
        date: "3 Years ago",
        comment: "Kyle Simpson demystifies everything confusing about JavaScript. After reading this, I finally understand closures, prototypes, and async/await at a deep level."
      }
    ]
  },
  {
    id: "intro-algorithms",
    title: "Introduction to Algorithms",
    authorId: "arundhati-roy",
    authorName: "Cormen, Leiserson, Rivest, Stein",
    category: "Tech",
    tags: ["Algorithms", "Computer Science", "Data Structures"],
    themeColor: "from-gray-900 to-gray-700",
    coverStyle: {
      bgGradient: "from-gray-900 via-gray-800 to-gray-900",
      textLight: true,
      pattern: "grid"
    },
    description: "The worldwide standard textbook for computer science students. Introduction to Algorithms, or CLRS, provides comprehensive coverage of algorithms and data structures. From sorting and searching to dynamic programming and graph algorithms, this book covers it all with mathematical rigor and clear explanation.",
    publisher: "MIT Press",
    publicationDate: "05 July 2022",
    language: "English",
    printLength: 1312,
    rating: 4.5,
    reviewsCount: 3421,
    price: 89.99,
    reviews: [
      {
        id: "rev-clrs1",
        reviewerName: "CS Student",
        avatarColor: "bg-gray-600",
        rating: 5,
        date: "1 Year ago",
        comment: "The definitive reference for computer science algorithms. Dense but indispensable. I refer back to this constantly during competitive programming and system design interviews."
      }
    ]
  },

  // ===== CLASSICS =====
  {
    id: "casual-vacancy",
    title: "The Casual Vacancy",
    authorId: "jk-rowling",
    authorName: "J.K. Rowling",
    category: "Classics",
    tags: ["Drama", "Social Satire", "Fiction"],
    themeColor: "from-red-950 to-red-800",
    coverStyle: {
      bgGradient: "from-rose-950 via-red-900 to-rose-950",
      textLight: true,
      pattern: "dots"
    },
    description: "When Barry Fairbrother dies unexpectedly in his early forties, the little town of Pagford is left in shock. Pagford is seemingly an English idyll, with a cobbled market square and an ancient abbey, but what lies behind the pretty facade is a town at war. Rich at war with poor, teenagers at war with their parents, wives at war with their husbands, teachers at war with their pupils.",
    publisher: "Little, Brown Book Group",
    publicationDate: "27 September 2012",
    language: "English",
    printLength: 503,
    rating: 4.1,
    reviewsCount: 310,
    price: 19.99,
    reviews: [
      {
        id: "rev-cv1",
        reviewerName: "Emma Watson",
        avatarColor: "bg-red-400",
        rating: 4,
        date: "2 Years ago",
        comment: "A dark, witty, and deeply moving portrayal of local politics and human behavior. Rowling writes non-magical characters with outstanding depth."
      }
    ]
  },
  {
    id: "the-past-is-rising",
    title: "The Past is Rising",
    authorId: "zeeversevault",
    authorName: "ZeeverseVault",
    category: "Classics",
    tags: ["Historical", "Fiction", "Atmospheric"],
    themeColor: "from-indigo-950 to-indigo-800",
    coverStyle: {
      bgGradient: "from-indigo-950 via-purple-900 to-indigo-950",
      textLight: true,
      pattern: "lines"
    },
    description: "A breathtaking epic following three generations in a village that disappears and reappears along with the tides. Richly atmospheric and filled with subtle magic realism, this book has been hailed as a landmark in historical fiction, examining how the ghosts of our ancestors continue to shape our daily choices.",
    publisher: "Ailaysa Publishing",
    publicationDate: "15 April 2026",
    language: "English",
    printLength: 210,
    rating: 4.8,
    reviewsCount: 88,
    price: 11.99,
    reviews: [
      {
        id: "rev-tp1",
        reviewerName: "Nisha P.",
        avatarColor: "bg-fuchsia-600",
        rating: 5,
        date: "3 Days ago",
        comment: "Poetic prose, gorgeous descriptions, and a haunting narrative that lingered in my mind for days. ZeeverseVault is one of my favorite new writers."
      }
    ]
  },
  {
    id: "pride-prejudice",
    title: "Pride and Prejudice",
    authorId: "arundhati-roy",
    authorName: "Jane Austen",
    category: "Classics",
    tags: ["Romance", "Victorian", "Literary Classic"],
    themeColor: "from-rose-900 to-pink-800",
    coverStyle: {
      bgGradient: "from-rose-900 via-pink-800 to-rose-900",
      textLight: true,
      pattern: "flowers"
    },
    description: "Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language. Jane Austen's witty comedy of manners—a novel of courtship and social morality—follows Elizabeth Bennet and the proud Mr. Darcy in their transformative relationship.",
    publisher: "T. Egerton (Original), Penguin Classics",
    publicationDate: "28 January 1813",
    language: "English",
    printLength: 432,
    rating: 4.8,
    reviewsCount: 18231,
    price: 8.99,
    reviews: [
      {
        id: "rev-pp-cls1",
        reviewerName: "Charlotte D.",
        avatarColor: "bg-rose-500",
        rating: 5,
        date: "6 Months ago",
        comment: "It is a truth universally acknowledged that this book is a masterpiece. Austen's wit and insights into society and human nature are as sharp today as ever."
      }
    ]
  },
  {
    id: "to-kill-mockingbird",
    title: "To Kill a Mockingbird",
    authorId: "arundhati-roy",
    authorName: "Harper Lee",
    category: "Classics",
    tags: ["American Classic", "Justice", "Social Commentary"],
    themeColor: "from-orange-900 to-amber-800",
    coverStyle: {
      bgGradient: "from-orange-900 via-amber-800 to-orange-900",
      textLight: true,
      pattern: "dots"
    },
    description: "Voted America's Best-Loved Novel in PBS's The Great American Read. Harper Lee's Pulitzer Prize–winning masterworks of honor and injustice in the deep South—and the heroism of one man in the face of blind and violent hatred.",
    publisher: "J. B. Lippincott & Co.",
    publicationDate: "11 July 1960",
    language: "English",
    printLength: 336,
    rating: 4.9,
    reviewsCount: 21093,
    price: 12.99,
    reviews: [
      {
        id: "rev-tkm1",
        reviewerName: "Atticus F.",
        avatarColor: "bg-orange-700",
        rating: 5,
        date: "1 Year ago",
        comment: "An immortal, beautiful story about courage, compassion, and the fight for justice. Atticus Finch remains one of literature's greatest moral heroes."
      }
    ]
  },
  {
    id: "great-gatsby",
    title: "The Great Gatsby",
    authorId: "morgan-housel",
    authorName: "F. Scott Fitzgerald",
    category: "Classics",
    tags: ["American Classic", "Jazz Age", "Social Commentary"],
    themeColor: "from-yellow-700 to-amber-900",
    coverStyle: {
      bgGradient: "from-yellow-700 via-amber-900 to-yellow-700",
      textLight: false,
      pattern: "circles"
    },
    description: "Set in the Jazz Age on Long Island, near New York City, the novel depicts the mysterious millionaire Jay Gatsby and his quixotic passion and obsession with the beautiful former debutante Daisy Buchanan. Viewed as 'the great American novel', The Great Gatsby remains a timeless exploration of dreams, wealth, and the American condition.",
    publisher: "Charles Scribner's Sons",
    publicationDate: "10 April 1925",
    language: "English",
    printLength: 180,
    rating: 4.6,
    reviewsCount: 14782,
    price: 9.99,
    reviews: [
      {
        id: "rev-gg-cls1",
        reviewerName: "Jordan B.",
        avatarColor: "bg-yellow-700",
        rating: 5,
        date: "2 Years ago",
        comment: "So we beat on, boats against the current. That last line captures the tragedy of Gatsby and the American Dream perfectly. An exquisite, haunting masterpiece."
      }
    ]
  },

  // ===== KIDS =====
  {
    id: "harry-potter-1",
    title: "Harry Potter and the Sorcerer's Stone",
    authorId: "jk-rowling",
    authorName: "J.K. Rowling",
    category: "Kids",
    tags: ["Fantasy", "Magic", "Adventure", "Bestseller"],
    themeColor: "from-amber-900 to-red-900",
    coverStyle: {
      bgGradient: "from-amber-900 via-rose-950 to-amber-950",
      textLight: true,
      pattern: "stars"
    },
    description: "Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. Addressed in green ink on yellowish parchment with a purple seal, they are swiftly confiscated by his grisly aunt and uncle. Then, on Harry's eleventh birthday, a great beetle-eyed giant of a man called Rubeus Hagrid bursts in with some astonishing news: Harry Potter is a wizard!",
    publisher: "Scholastic",
    publicationDate: "26 June 1997",
    language: "English",
    printLength: 309,
    rating: 4.9,
    reviewsCount: 15822,
    price: 24.99,
    reviews: [
      {
        id: "rev-hp1",
        reviewerName: "Ron W.",
        avatarColor: "bg-red-500",
        rating: 5,
        date: "Last month",
        comment: "Absolutely magical! The beginning of the greatest story ever told. Suitable for kids and all adults. Reread it every year!"
      }
    ]
  },
  {
    id: "harry-potter-2",
    title: "Harry Potter and the Chamber of Secrets",
    authorId: "jk-rowling",
    authorName: "J.K. Rowling",
    category: "Kids",
    tags: ["Fantasy", "Magic", "Adventure"],
    themeColor: "from-cyan-950 to-blue-900",
    coverStyle: {
      bgGradient: "from-cyan-950 via-blue-950 to-slate-900",
      textLight: true,
      pattern: "snakes"
    },
    description: "Harry Potter's summer has included the worst birthday ever, doomy warnings from a house-elf called Dobby, and rescue from the Dursleys by his friend Ron Weasley in a magical flying car! Back at Hogwarts School of Witchcraft and Wizardry for his second year, Harry hears strange whispers echo through empty corridors - and then the attacks start.",
    publisher: "Scholastic",
    publicationDate: "02 July 1998",
    language: "English",
    printLength: 341,
    rating: 4.8,
    reviewsCount: 12403,
    price: 24.99,
    reviews: [
      {
        id: "rev-hp2-1",
        reviewerName: "Hermione G.",
        avatarColor: "bg-purple-600",
        rating: 5,
        date: "2 Months ago",
        comment: "Darker and more exciting than the first. The mystery of the chamber of secrets keeps you guessing until the very end."
      }
    ]
  },

  // ===== SELF HELP =====
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    authorId: "chetan-bhagat",
    authorName: "James Clear",
    category: "Self help",
    tags: ["Mindset", "Productivity", "Bestseller"],
    themeColor: "from-blue-950 to-sky-900",
    coverStyle: {
      bgGradient: "from-blue-950 via-sky-950 to-slate-900",
      textLight: true,
      pattern: "grid"
    },
    description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
    publisher: "Avery",
    publicationDate: "16 October 2018",
    language: "English",
    printLength: 320,
    rating: 4.9,
    reviewsCount: 22841,
    price: 16.99,
    reviews: [
      {
        id: "rev-ah1",
        reviewerName: "James T.",
        avatarColor: "bg-blue-600",
        rating: 5,
        date: "1 Year ago",
        comment: "This book rewired how I think about improvement. The concept of identity-based habits is transformative. My most recommended book."
      }
    ]
  }
];
