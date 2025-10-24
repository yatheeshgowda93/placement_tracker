export interface AptitudeQuestion {
  id: string;
  category: "quantitative" | "logical" | "verbal" | "technical" | "general";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  timeLimit: number; // in seconds
  topic: string;
  hints?: string[];
}

export const aptitudeQuestions: AptitudeQuestion[] = [
  // Quantitative Questions
  {
    id: "quant_001",
    category: "quantitative",
    difficulty: "easy",
    question: "If a train travels 120 km in 2 hours, what is its speed?",
    options: ["60 km/h", "240 km/h", "30 km/h", "120 km/h"],
    correctAnswer: 0,
    explanation: "Speed = Distance / Time = 120 km / 2 hours = 60 km/h",
    timeLimit: 60,
    topic: "Speed and Distance",
    hints: ["Use the formula: Speed = Distance / Time"]
  },
  {
    id: "quant_002",
    category: "quantitative",
    difficulty: "medium",
    question: "A shopkeeper marks his goods 20% above cost price and gives a discount of 10%. What is his profit percentage?",
    options: ["8%", "10%", "12%", "18%"],
    correctAnswer: 0,
    explanation: "Let CP = 100, MP = 120, SP = 120 - 10% of 120 = 108. Profit = 8%",
    timeLimit: 90,
    topic: "Profit and Loss",
    hints: ["Assume cost price as 100 for easier calculation", "Calculate marked price first, then selling price"]
  },
  {
    id: "quant_003",
    category: "quantitative",
    difficulty: "hard",
    question: "In how many ways can 5 people be seated around a circular table?",
    options: ["24", "120", "60", "12"],
    correctAnswer: 0,
    explanation: "For circular arrangements, (n-1)! = (5-1)! = 4! = 24",
    timeLimit: 120,
    topic: "Permutations and Combinations",
    hints: ["In circular arrangements, one position is fixed", "Use (n-1)! formula for circular permutations"]
  },
  {
    id: "quant_004",
    category: "quantitative",
    difficulty: "medium",
    question: "If 2x + 3y = 12 and 3x + 2y = 13, what is the value of x + y?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 0,
    explanation: "Adding both equations: 5x + 5y = 25, so x + y = 5",
    timeLimit: 90,
    topic: "Linear Equations",
    hints: ["Add both equations to eliminate variables", "Look for patterns in coefficients"]
  },
  {
    id: "quant_005",
    category: "quantitative",
    difficulty: "easy",
    question: "What is 25% of 200?",
    options: ["50", "75", "100", "125"],
    correctAnswer: 0,
    explanation: "25% of 200 = (25/100) × 200 = 50",
    timeLimit: 30,
    topic: "Percentage",
    hints: ["Convert percentage to decimal: 25% = 0.25"]
  },

  // Logical Reasoning Questions
  {
    id: "logical_001",
    category: "logical",
    difficulty: "medium",
    question: "If all roses are flowers and some flowers are red, which of the following is necessarily true?",
    options: ["All roses are red", "Some roses are red", "No roses are red", "Cannot be determined"],
    correctAnswer: 3,
    explanation: "We cannot determine if roses are red from the given information",
    timeLimit: 90,
    topic: "Logical Deduction",
    hints: ["Draw a Venn diagram to visualize the relationships", "Look for necessary vs possible conclusions"]
  },
  {
    id: "logical_002",
    category: "logical",
    difficulty: "hard",
    question: "Complete the series: 2, 6, 12, 20, 30, ?",
    options: ["42", "40", "44", "36"],
    correctAnswer: 0,
    explanation: "The pattern is n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42",
    timeLimit: 120,
    topic: "Number Series",
    hints: ["Look for patterns in differences between consecutive numbers", "Try multiplying consecutive numbers"]
  },
  {
    id: "logical_003",
    category: "logical",
    difficulty: "easy",
    question: "If Monday is the 1st day of the month, what day will be the 15th?",
    options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    correctAnswer: 0,
    explanation: "15 days = 2 weeks + 1 day, so it will be Monday again",
    timeLimit: 60,
    topic: "Calendar Problems",
    hints: ["Calculate how many weeks and extra days", "Use modulo 7 for day calculations"]
  },
  {
    id: "logical_004",
    category: "logical",
    difficulty: "medium",
    question: "A is taller than B, B is taller than C, and C is taller than D. Who is the shortest?",
    options: ["A", "B", "C", "D"],
    correctAnswer: 3,
    explanation: "From the given information: A > B > C > D, so D is the shortest",
    timeLimit: 75,
    topic: "Ordering and Ranking",
    hints: ["Write down the relationships in order", "Use > symbol to represent 'taller than'"]
  },
  {
    id: "logical_005",
    category: "logical",
    difficulty: "hard",
    question: "If 'COMPUTER' is coded as 'RFUVQNPC', how is 'PROGRAM' coded?",
    options: ["QSPHSBN", "QSPHSBM", "QSPHSBN", "QSPHSBO"],
    correctAnswer: 0,
    explanation: "Each letter is shifted by +1 in the alphabet: P→Q, R→S, O→P, G→H, R→S, A→B, M→N",
    timeLimit: 120,
    topic: "Coding and Decoding",
    hints: ["Look for patterns in letter shifts", "Compare corresponding letters in the word and code"]
  },

  // Verbal Reasoning Questions
  {
    id: "verbal_001",
    category: "verbal",
    difficulty: "easy",
    question: "Choose the word that best completes the sentence: The student was _____ for his excellent performance.",
    options: ["praised", "criticized", "ignored", "punished"],
    correctAnswer: 0,
    explanation: "The context suggests positive recognition for excellent performance, so 'praised' fits best",
    timeLimit: 45,
    topic: "Context Completion",
    hints: ["Look for context clues in the sentence", "Consider the meaning of 'excellent performance'"]
  },
  {
    id: "verbal_002",
    category: "verbal",
    difficulty: "medium",
    question: "Which word is most similar in meaning to 'ABUNDANT'?",
    options: ["Scarce", "Plentiful", "Rare", "Limited"],
    correctAnswer: 1,
    explanation: "Abundant means existing in large quantities; plentiful has the same meaning",
    timeLimit: 60,
    topic: "Synonyms",
    hints: ["Think about what 'abundant' means", "Look for words with similar meanings"]
  },
  {
    id: "verbal_003",
    category: "verbal",
    difficulty: "hard",
    question: "Identify the odd one out: Apple, Orange, Banana, Carrot",
    options: ["Apple", "Orange", "Banana", "Carrot"],
    correctAnswer: 3,
    explanation: "Carrot is a vegetable while the others are fruits",
    timeLimit: 75,
    topic: "Classification",
    hints: ["Look for common characteristics", "Consider categories like fruits vs vegetables"]
  },
  {
    id: "verbal_004",
    category: "verbal",
    difficulty: "medium",
    question: "Choose the correct spelling:",
    options: ["Accomodate", "Accommodate", "Acommodate", "Accomodate"],
    correctAnswer: 1,
    explanation: "Accommodate has double 'c' and double 'm'",
    timeLimit: 30,
    topic: "Spelling",
    hints: ["Remember the rule: accommodate has double consonants", "Break the word into syllables"]
  },
  {
    id: "verbal_005",
    category: "verbal",
    difficulty: "easy",
    question: "What is the plural of 'child'?",
    options: ["childs", "children", "childes", "child"],
    correctAnswer: 1,
    explanation: "The plural of 'child' is 'children' (irregular plural)",
    timeLimit: 30,
    topic: "Grammar",
    hints: ["This is an irregular plural form", "Think of common irregular plurals"]
  },

  // Technical Questions
  {
    id: "tech_001",
    category: "technical",
    difficulty: "medium",
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctAnswer: 1,
    explanation: "Binary search has O(log n) time complexity as it eliminates half the search space in each iteration",
    timeLimit: 60,
    topic: "Algorithms",
    hints: ["Think about how binary search works", "Consider how the search space reduces in each step"]
  },
  {
    id: "tech_002",
    category: "technical",
    difficulty: "easy",
    question: "Which of the following is NOT a programming language?",
    options: ["Python", "HTML", "Java", "C++"],
    correctAnswer: 1,
    explanation: "HTML is a markup language, not a programming language",
    timeLimit: 45,
    topic: "Programming Languages",
    hints: ["Consider the difference between markup and programming languages", "Think about what each technology is used for"]
  },
  {
    id: "tech_003",
    category: "technical",
    difficulty: "hard",
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"],
    correctAnswer: 0,
    explanation: "SQL stands for Structured Query Language, used for managing relational databases",
    timeLimit: 60,
    topic: "Database",
    hints: ["Think about what SQL is used for", "Consider the 'structured' nature of relational databases"]
  },
  {
    id: "tech_004",
    category: "technical",
    difficulty: "medium",
    question: "Which HTTP status code indicates 'Not Found'?",
    options: ["200", "404", "500", "301"],
    correctAnswer: 1,
    explanation: "HTTP 404 status code indicates that the requested resource was not found",
    timeLimit: 45,
    topic: "Web Development",
    hints: ["Think about common web errors", "Consider what happens when a page doesn't exist"]
  },
  {
    id: "tech_005",
    category: "technical",
    difficulty: "easy",
    question: "What is the primary purpose of CSS?",
    options: ["To create web pages", "To style web pages", "To add interactivity", "To store data"],
    correctAnswer: 1,
    explanation: "CSS (Cascading Style Sheets) is used to style and format web pages",
    timeLimit: 45,
    topic: "Web Development",
    hints: ["Think about what CSS controls", "Consider the visual aspects of web pages"]
  },

  // General Knowledge Questions
  {
    id: "general_001",
    category: "general",
    difficulty: "easy",
    question: "Who is known as the 'Father of Computer Science'?",
    options: ["Bill Gates", "Alan Turing", "Steve Jobs", "Tim Berners-Lee"],
    correctAnswer: 1,
    explanation: "Alan Turing is widely considered the father of computer science and artificial intelligence",
    timeLimit: 60,
    topic: "Computer Science History",
    hints: ["Think about foundational work in computer science", "Consider who developed the concept of algorithms"]
  },
  {
    id: "general_002",
    category: "general",
    difficulty: "medium",
    question: "Which company developed the Android operating system?",
    options: ["Apple", "Microsoft", "Google", "Samsung"],
    correctAnswer: 2,
    explanation: "Google developed Android, though it was originally created by Android Inc. which Google acquired",
    timeLimit: 60,
    topic: "Technology Companies",
    hints: ["Think about which company owns Android", "Consider major tech companies and their products"]
  },
  {
    id: "general_003",
    category: "general",
    difficulty: "hard",
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Programming Interface", "Automated Programming Interface", "Application Process Interface"],
    correctAnswer: 0,
    explanation: "API stands for Application Programming Interface, which allows different software applications to communicate",
    timeLimit: 60,
    topic: "Software Development",
    hints: ["Think about what APIs do", "Consider how different applications communicate"]
  },
  {
    id: "general_004",
    category: "general",
    difficulty: "medium",
    question: "Which programming paradigm does JavaScript primarily follow?",
    options: ["Procedural", "Object-Oriented", "Functional", "All of the above"],
    correctAnswer: 3,
    explanation: "JavaScript supports multiple paradigms including procedural, object-oriented, and functional programming",
    timeLimit: 75,
    topic: "Programming Paradigms",
    hints: ["Consider JavaScript's flexibility", "Think about different ways to write JavaScript code"]
  },
  {
    id: "general_005",
    category: "general",
    difficulty: "easy",
    question: "What is the main purpose of version control systems like Git?",
    options: ["To compile code", "To track changes in code", "To run programs", "To debug code"],
    correctAnswer: 1,
    explanation: "Version control systems like Git are used to track changes, manage different versions, and collaborate on code",
    timeLimit: 60,
    topic: "Software Development Tools",
    hints: ["Think about what 'version control' means", "Consider how teams collaborate on code"]
  }
];

// Helper functions
export const getQuestionsByCategory = (category: AptitudeQuestion['category']): AptitudeQuestion[] => {
  return aptitudeQuestions.filter(question => question.category === category);
};

export const getQuestionsByDifficulty = (difficulty: AptitudeQuestion['difficulty']): AptitudeQuestion[] => {
  return aptitudeQuestions.filter(question => question.difficulty === difficulty);
};

export const getQuestionsByTopic = (topic: string): AptitudeQuestion[] => {
  return aptitudeQuestions.filter(question => 
    question.topic.toLowerCase().includes(topic.toLowerCase())
  );
};

export const getRandomQuestions = (count: number): AptitudeQuestion[] => {
  const shuffled = [...aptitudeQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const getMixedQuestions = (count: number): AptitudeQuestion[] => {
  const categories: AptitudeQuestion['category'][] = ['quantitative', 'logical', 'verbal', 'technical', 'general'];
  const questions: AptitudeQuestion[] = [];
  
  const questionsPerCategory = Math.ceil(count / categories.length);
  
  categories.forEach(category => {
    const categoryQuestions = getQuestionsByCategory(category);
    const shuffled = categoryQuestions.sort(() => 0.5 - Math.random());
    questions.push(...shuffled.slice(0, questionsPerCategory));
  });
  
  return questions.slice(0, count);
};
