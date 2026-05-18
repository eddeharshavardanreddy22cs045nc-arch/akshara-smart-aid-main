export type SubjectId = "math" | "science" | "social";

export interface Subject {
  id: SubjectId;
  name: string;
  emoji: string;
  gradient: string;
  color: string;
  chapters: string[];
}

export const SUBJECTS: Subject[] = [
  {
    id: "math",
    name: "Mathematics",
    emoji: "📐",
    gradient: "bg-gradient-math",
    color: "math",
    chapters: [
      "Real Numbers",
      "Polynomials",
      "Pair of Linear Equations",
      "Quadratic Equations",
      "Arithmetic Progressions",
      "Triangles",
      "Coordinate Geometry",
      "Trigonometry",
      "Circles",
      "Surface Areas & Volumes",
      "Statistics",
      "Probability",
    ],
  },
  {
    id: "science",
    name: "Science",
    emoji: "🔬",
    gradient: "bg-gradient-science",
    color: "science",
    chapters: [
      "Light - Reflection & Refraction",
      "Human Eye & Colourful World",
      "Electricity",
      "Magnetic Effects of Current",
      "Chemical Reactions",
      "Acids, Bases & Salts",
      "Metals & Non-metals",
      "Carbon Compounds",
      "Life Processes",
      "Heredity & Evolution",
      "Our Environment",
    ],
  },
  {
    id: "social",
    name: "Social Studies",
    emoji: "🌍",
    gradient: "bg-gradient-social",
    color: "social",
    chapters: [
      "Rise of Nationalism in Europe",
      "Nationalism in India",
      "The Making of Global World",
      "Resources & Development",
      "Forest & Wildlife",
      "Water Resources",
      "Agriculture",
      "Power Sharing",
      "Federalism",
      "Democracy & Diversity",
      "Development",
      "Sectors of Indian Economy",
    ],
  },
];

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  topic: string;
}

export const QUIZZES: Record<SubjectId, QuizQuestion[]> = {
  math: [
    { q: "HCF of 96 and 404 is?", options: ["2", "4", "6", "8"], answer: 1, topic: "Real Numbers" },
    { q: "Degree of polynomial 3x³ - 2x² + 5 is?", options: ["1", "2", "3", "5"], answer: 2, topic: "Polynomials" },
    { q: "Roots of x² - 5x + 6 = 0 are?", options: ["2, 3", "1, 6", "-2, -3", "0, 5"], answer: 0, topic: "Quadratic Equations" },
    { q: "Common difference of AP: 3, 7, 11, 15… is?", options: ["3", "4", "5", "7"], answer: 1, topic: "Arithmetic Progressions" },
    { q: "sin 30° equals?", options: ["1/2", "√3/2", "1", "0"], answer: 0, topic: "Trigonometry" },
    { q: "Distance between (0,0) and (3,4) is?", options: ["5", "7", "4", "3"], answer: 0, topic: "Coordinate Geometry" },
    { q: "Number of tangents from a point on a circle?", options: ["0", "1", "2", "Infinite"], answer: 1, topic: "Circles" },
    { q: "Area of circle with r=7 (π=22/7)?", options: ["154", "144", "49", "44"], answer: 0, topic: "Surface Areas & Volumes" },
    { q: "Mean of 2,4,6,8,10?", options: ["5", "6", "7", "8"], answer: 1, topic: "Statistics" },
    { q: "Probability of getting a head in coin toss?", options: ["0", "1/4", "1/2", "1"], answer: 2, topic: "Probability" },
  ],
  science: [
    { q: "Speed of light in vacuum (m/s)?", options: ["3×10⁶", "3×10⁸", "3×10¹⁰", "3×10⁵"], answer: 1, topic: "Light - Reflection & Refraction" },
    { q: "Unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Watt"], answer: 2, topic: "Electricity" },
    { q: "Defect of vision corrected by concave lens?", options: ["Hypermetropia", "Myopia", "Presbyopia", "Astigmatism"], answer: 1, topic: "Human Eye & Colourful World" },
    { q: "Chemical formula of baking soda?", options: ["NaOH", "NaHCO₃", "Na₂CO₃", "NaCl"], answer: 1, topic: "Acids, Bases & Salts" },
    { q: "Most reactive metal?", options: ["Iron", "Copper", "Sodium", "Gold"], answer: 2, topic: "Metals & Non-metals" },
    { q: "Functional group of alcohols?", options: ["-CHO", "-OH", "-COOH", "-NH₂"], answer: 1, topic: "Carbon Compounds" },
    { q: "Site of photosynthesis?", options: ["Mitochondria", "Nucleus", "Chloroplast", "Ribosome"], answer: 2, topic: "Life Processes" },
    { q: "Father of genetics?", options: ["Darwin", "Mendel", "Lamarck", "Watson"], answer: 1, topic: "Heredity & Evolution" },
    { q: "Direction of induced current is given by?", options: ["Ohm's Law", "Fleming's Right Hand Rule", "Lenz's Law", "Both B & C"], answer: 3, topic: "Magnetic Effects of Current" },
    { q: "pH of pure water?", options: ["0", "7", "14", "1"], answer: 1, topic: "Acids, Bases & Salts" },
  ],
  social: [
    { q: "Who unified Germany in 1871?", options: ["Bismarck", "Garibaldi", "Cavour", "Mazzini"], answer: 0, topic: "Rise of Nationalism in Europe" },
    { q: "Salt March was led by?", options: ["Nehru", "Bose", "Gandhi", "Patel"], answer: 2, topic: "Nationalism in India" },
    { q: "Largest producer of jute in India?", options: ["Bihar", "West Bengal", "Assam", "Odisha"], answer: 1, topic: "Agriculture" },
    { q: "Rabi crops are sown in?", options: ["June-July", "Oct-Dec", "Mar-Apr", "Aug-Sep"], answer: 1, topic: "Agriculture" },
    { q: "Tertiary sector includes?", options: ["Farming", "Manufacturing", "Banking", "Mining"], answer: 2, topic: "Sectors of Indian Economy" },
    { q: "Federalism means?", options: ["Single govt", "Two-level govt", "No govt", "Monarchy"], answer: 1, topic: "Federalism" },
    { q: "Who wrote 'Hind Swaraj'?", options: ["Tagore", "Gandhi", "Nehru", "Tilak"], answer: 1, topic: "Nationalism in India" },
    { q: "HDI is measured by?", options: ["WHO", "UNDP", "World Bank", "IMF"], answer: 1, topic: "Development" },
    { q: "Largest dam in India?", options: ["Bhakra", "Tehri", "Sardar Sarovar", "Hirakud"], answer: 1, topic: "Water Resources" },
    { q: "Belgium model emphasizes?", options: ["Majority rule", "Power sharing", "Monarchy", "Single language"], answer: 1, topic: "Power Sharing" },
  ],
};

export const QUOTES = [
  "Education is the most powerful weapon you can use to change the world.",
  "Small steps every day lead to big results.",
  "Believe you can and you're halfway there.",
  "The expert in anything was once a beginner.",
  "Learning never exhausts the mind.",
];
