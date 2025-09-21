export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  hint?: string;
}

export const staticQuizQuestions: QuizQuestion[] = [
  {
    id: 'diversification-1',
    question: 'What is the term for spreading your investments across different assets to reduce risk?',
    options: ['Concentration', 'Diversification', 'Speculation', 'Liquidation'],
    correctAnswer: 1,
    explanation: 'Diversification is the practice of spreading investments across various financial instruments, industries, and other categories to minimize potential losses. It\'s like not putting all your eggs in one basket!',
    category: 'investing',
    difficulty: 'beginner',
    hint: 'It\'s like not putting all your eggs in one basket! 🥚'
  },
  {
    id: 'sip-1',
    question: 'What does SIP stand for in investment terms?',
    options: ['Systematic Investment Plan', 'Strategic Investment Portfolio', 'Simple Interest Plan', 'Secure Investment Program'],
    correctAnswer: 0,
    explanation: 'SIP stands for Systematic Investment Plan, which allows you to invest a fixed amount regularly in mutual funds, helping build wealth through disciplined investing.',
    category: 'investing',
    difficulty: 'beginner',
    hint: 'Think of it as a systematic way to invest regularly!'
  },
  {
    id: 'compound-interest-1',
    question: 'Compound interest is often called the "eighth wonder of the world" because:',
    options: ['It\'s very complex to calculate', 'It generates interest on both principal and accumulated interest', 'It was discovered recently', 'It only works for large amounts'],
    correctAnswer: 1,
    explanation: 'Compound interest is powerful because it generates returns not just on your original investment (principal), but also on the interest that has already been earned. This creates exponential growth over time.',
    category: 'banking',
    difficulty: 'beginner',
    hint: 'Think about earning interest on your interest!'
  },
  {
    id: 'inflation-1',
    question: 'If inflation is 5% per year, what happens to your purchasing power?',
    options: ['It increases by 5%', 'It stays the same', 'It decreases by 5%', 'It doubles'],
    correctAnswer: 2,
    explanation: 'When inflation is 5%, your purchasing power decreases by approximately 5%. This means you need 5% more money to buy the same goods and services as the previous year.',
    category: 'economics',
    difficulty: 'beginner',
    hint: 'Think about how prices of goods change over time!'
  },
  {
    id: 'emergency-fund-1',
    question: 'How many months of expenses should you ideally have in an emergency fund?',
    options: ['1-2 months', '3-6 months', '12-24 months', '6-12 months'],
    correctAnswer: 1,
    explanation: 'Financial experts typically recommend having 3-6 months worth of living expenses in an emergency fund. This provides a safety net for unexpected job loss, medical emergencies, or major repairs.',
    category: 'strategy',
    difficulty: 'beginner',
    hint: 'Consider how long it might take to find a new job!'
  },
  {
    id: 'mutual-funds-1',
    question: 'What is the main advantage of investing in mutual funds over individual stocks?',
    options: ['Higher guaranteed returns', 'Lower fees', 'Professional management and diversification', 'No risk involved'],
    correctAnswer: 2,
    explanation: 'Mutual funds offer professional management and built-in diversification. Fund managers research and select investments, and your money is spread across many securities, reducing individual stock risk.',
    category: 'investing',
    difficulty: 'beginner',
    hint: 'Think about getting professional help and spreading risk!'
  },
  {
    id: 'roi-1',
    question: 'If you invest ₹10,000 and it grows to ₹12,000, what is your ROI?',
    options: ['10%', '15%', '20%', '25%'],
    correctAnswer: 2,
    explanation: 'ROI = (Final Value - Initial Investment) / Initial Investment × 100. So (₹12,000 - ₹10,000) / ₹10,000 × 100 = 20%.',
    category: 'metrics',
    difficulty: 'beginner',
    hint: 'Use the formula: (Gain - Cost) / Cost × 100%'
  },
  {
    id: 'fixed-deposit-1',
    question: 'What is the main disadvantage of Fixed Deposits compared to equity investments?',
    options: ['They are very risky', 'Returns may not beat inflation', 'They require large minimum amounts', 'They have no lock-in period'],
    correctAnswer: 1,
    explanation: 'Fixed Deposits typically offer lower returns that may not keep pace with inflation, meaning your real purchasing power could decrease over time despite earning interest.',
    category: 'banking',
    difficulty: 'intermediate',
    hint: 'Think about how FD returns compare to inflation rates!'
  },
  {
    id: 'market-cap-1',
    question: 'Market capitalization is calculated by:',
    options: ['Total assets of the company', 'Share price × Number of outstanding shares', 'Annual revenue of the company', 'Total debt of the company'],
    correctAnswer: 1,
    explanation: 'Market capitalization equals the current share price multiplied by the total number of outstanding shares. It represents the total market value of a company.',
    category: 'investing',
    difficulty: 'intermediate',
    hint: 'Think about the total value of all shares in the market!'
  },
  {
    id: 'credit-score-1',
    question: 'Which factor has the biggest impact on your credit score?',
    options: ['Age of credit accounts', 'Payment history', 'Types of credit', 'Recent credit inquiries'],
    correctAnswer: 1,
    explanation: 'Payment history typically accounts for about 35% of your credit score and is the most important factor. Making payments on time consistently is crucial for a good credit score.',
    category: 'banking',
    difficulty: 'beginner',
    hint: 'What\'s the most important thing lenders want to see?'
  }
];

export const quizCategories = [
  { id: 'general', label: 'General Finance' },
  { id: 'investing', label: 'Investing' },
  { id: 'banking', label: 'Banking' },
  { id: 'insurance', label: 'Insurance' },
  { id: 'economics', label: 'Economics' },
  { id: 'metrics', label: 'Financial Metrics' },
  { id: 'strategy', label: 'Financial Strategy' }
];
