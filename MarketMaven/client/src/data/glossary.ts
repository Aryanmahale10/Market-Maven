export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: 'investing' | 'banking' | 'insurance' | 'economics' | 'metrics' | 'strategy';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  relatedTerms: string[];
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'sip',
    term: 'SIP',
    definition: 'Systematic Investment Plan - A method to invest fixed amounts regularly in mutual funds, helping you build wealth through disciplined investing.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Mutual Fund', 'Dollar Cost Averaging', 'Compound Interest']
  },
  {
    id: 'roi',
    term: 'ROI',
    definition: 'Return on Investment - A measure of the efficiency of an investment, calculated as (Gain - Cost) / Cost × 100%.',
    category: 'metrics',
    difficulty: 'beginner',
    relatedTerms: ['Return', 'Profit', 'Performance']
  },
  {
    id: 'mutual-fund',
    term: 'Mutual Fund',
    definition: 'A pooled investment vehicle that collects money from many investors to buy securities like stocks, bonds, or other assets.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['SIP', 'ETF', 'Portfolio', 'Diversification']
  },
  {
    id: 'inflation',
    term: 'Inflation',
    definition: 'The rate at which the general level of prices for goods and services rises, reducing purchasing power over time.',
    category: 'economics',
    difficulty: 'beginner',
    relatedTerms: ['Purchasing Power', 'Real Return', 'Cost of Living']
  },
  {
    id: 'etf',
    term: 'ETF',
    definition: 'Exchange Traded Fund - A marketable security that tracks an index, commodity, bonds, or basket of assets but trades like a stock.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Index Fund', 'Mutual Fund', 'Stock Exchange']
  },
  {
    id: 'diversification',
    term: 'Diversification',
    definition: 'An investment strategy that spreads risk across various financial instruments, industries, and other categories to minimize losses.',
    category: 'strategy',
    difficulty: 'beginner',
    relatedTerms: ['Risk Management', 'Portfolio', 'Asset Allocation']
  },
  {
    id: 'compound-interest',
    term: 'Compound Interest',
    definition: 'Interest calculated on the initial principal and accumulated interest from previous periods - "interest on interest".',
    category: 'banking',
    difficulty: 'beginner',
    relatedTerms: ['Simple Interest', 'Time Value of Money', 'Investment Growth']
  },
  {
    id: 'fixed-deposit',
    term: 'Fixed Deposit',
    definition: 'A financial instrument provided by banks offering higher interest rates than regular savings accounts for a fixed period.',
    category: 'banking',
    difficulty: 'beginner',
    relatedTerms: ['Interest Rate', 'Maturity', 'Principal']
  },
  {
    id: 'emergency-fund',
    term: 'Emergency Fund',
    definition: 'Money set aside to cover unexpected expenses or financial emergencies, typically 3-6 months of living expenses.',
    category: 'strategy',
    difficulty: 'beginner',
    relatedTerms: ['Liquidity', 'Financial Planning', 'Risk Management']
  },
  {
    id: 'market-cap',
    term: 'Market Capitalization',
    definition: 'The total value of a company\'s shares in the stock market, calculated as share price × number of outstanding shares.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Stock Price', 'Outstanding Shares', 'Company Valuation']
  },
  {
    id: 'dividend',
    term: 'Dividend',
    definition: 'A payment made by corporations to shareholders as a distribution of profits, usually paid quarterly.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Dividend Yield', 'Shareholders', 'Income Investing']
  },
  {
    id: 'volatility',
    term: 'Volatility',
    definition: 'The degree of variation in a trading price series over time, indicating the level of risk or uncertainty.',
    category: 'metrics',
    difficulty: 'intermediate',
    relatedTerms: ['Risk', 'Standard Deviation', 'Price Movement']
  },
  {
    id: 'asset-allocation',
    term: 'Asset Allocation',
    definition: 'The strategy of dividing investments among different asset categories like stocks, bonds, and cash to optimize risk and return.',
    category: 'strategy',
    difficulty: 'intermediate',
    relatedTerms: ['Diversification', 'Portfolio Management', 'Risk Tolerance']
  },
  {
    id: 'liquidity',
    term: 'Liquidity',
    definition: 'How quickly and easily an asset can be converted into cash without significantly affecting its price.',
    category: 'metrics',
    difficulty: 'beginner',
    relatedTerms: ['Cash', 'Marketability', 'Asset Conversion']
  },
  {
    id: 'credit-score',
    term: 'Credit Score',
    definition: 'A numerical representation of creditworthiness, ranging from 300-850, based on credit history and current credit status.',
    category: 'banking',
    difficulty: 'beginner',
    relatedTerms: ['Credit Report', 'FICO Score', 'Creditworthiness']
  },
  {
    id: 'term-insurance',
    term: 'Term Insurance',
    definition: 'A type of life insurance that provides coverage for a specific period at a fixed premium, with no cash value component.',
    category: 'insurance',
    difficulty: 'beginner',
    relatedTerms: ['Life Insurance', 'Premium', 'Death Benefit']
  },
  {
    id: 'health-insurance',
    term: 'Health Insurance',
    definition: 'Insurance coverage that pays for medical and surgical expenses incurred by the insured person.',
    category: 'insurance',
    difficulty: 'beginner',
    relatedTerms: ['Premium', 'Deductible', 'Coverage']
  },
  {
    id: 'emi',
    term: 'EMI',
    definition: 'Equated Monthly Installment - A fixed payment amount made by a borrower to a lender at a specified date each month.',
    category: 'banking',
    difficulty: 'beginner',
    relatedTerms: ['Loan', 'Interest Rate', 'Principal']
  },
  {
    id: 'ppf',
    term: 'PPF',
    definition: 'Public Provident Fund - A long-term savings scheme with tax benefits and a 15-year lock-in period.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Tax Savings', 'Lock-in Period', 'Government Scheme']
  },
  {
    id: 'nps',
    term: 'NPS',
    definition: 'National Pension System - A voluntary retirement savings scheme designed to enable systematic savings during employment.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Retirement Planning', 'Pension', 'Tax Benefits']
  },
  {
    id: 'elss',
    term: 'ELSS',
    definition: 'Equity Linked Savings Scheme - Mutual funds that invest in equity markets and offer tax deductions under Section 80C.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Tax Savings', 'Mutual Fund', 'Section 80C']
  },
  {
    id: 'nav',
    term: 'NAV',
    definition: 'Net Asset Value - The per-share value of a mutual fund calculated by dividing total assets minus liabilities by outstanding shares.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Mutual Fund', 'Unit Price', 'Fund Valuation']
  },
  {
    id: 'expense-ratio',
    term: 'Expense Ratio',
    definition: 'The annual fee charged by mutual funds or ETFs, expressed as a percentage of your investment.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Fund Fees', 'Mutual Fund', 'Investment Costs']
  },
  {
    id: 'debt-to-equity',
    term: 'Debt-to-Equity Ratio',
    definition: 'A financial ratio indicating the relative proportion of shareholders\' equity and debt used to finance assets.',
    category: 'metrics',
    difficulty: 'advanced',
    relatedTerms: ['Financial Leverage', 'Capital Structure', 'Financial Analysis']
  },
  {
    id: 'pe-ratio',
    term: 'P/E Ratio',
    definition: 'Price-to-Earnings ratio - A valuation metric comparing a company\'s current share price to its per-share earnings.',
    category: 'metrics',
    difficulty: 'intermediate',
    relatedTerms: ['Stock Valuation', 'Earnings', 'Market Price']
  },
  {
    id: 'gold-etf',
    term: 'Gold ETF',
    definition: 'Exchange Traded Funds that invest in gold and track the price of gold, providing exposure without physical ownership.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Gold Investment', 'ETF', 'Commodity']
  },
  {
    id: 'real-estate',
    term: 'Real Estate Investment',
    definition: 'Investment in physical property or real estate investment trusts (REITs) for income generation or capital appreciation.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['REIT', 'Property Investment', 'Capital Appreciation']
  },
  {
    id: 'systematic-withdrawal',
    term: 'SWP',
    definition: 'Systematic Withdrawal Plan - A facility to withdraw a fixed amount from mutual fund investments at regular intervals.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Mutual Fund', 'Income Planning', 'Regular Income']
  },
  {
    id: 'tax-harvesting',
    term: 'Tax Loss Harvesting',
    definition: 'The practice of selling investments at a loss to offset capital gains and reduce tax liability.',
    category: 'strategy',
    difficulty: 'advanced',
    relatedTerms: ['Capital Gains', 'Tax Planning', 'Investment Strategy']
  },
  {
    id: 'dollar-cost-averaging',
    term: 'Dollar Cost Averaging',
    definition: 'An investment strategy of buying a fixed dollar amount regularly, regardless of share price, to reduce impact of volatility.',
    category: 'strategy',
    difficulty: 'beginner',
    relatedTerms: ['SIP', 'Investment Strategy', 'Volatility Management']
  },
  {
    id: 'rebalancing',
    term: 'Portfolio Rebalancing',
    definition: 'The process of realigning the weightings of assets in a portfolio to maintain desired asset allocation.',
    category: 'strategy',
    difficulty: 'intermediate',
    relatedTerms: ['Asset Allocation', 'Portfolio Management', 'Risk Management']
  },
  {
    id: 'bear-market',
    term: 'Bear Market',
    definition: 'A market condition where prices are falling or expected to fall, typically defined as a 20% decline from recent highs.',
    category: 'economics',
    difficulty: 'beginner',
    relatedTerms: ['Bull Market', 'Market Cycles', 'Market Sentiment']
  },
  {
    id: 'bull-market',
    term: 'Bull Market',
    definition: 'A market condition where prices are rising or expected to rise, characterized by investor confidence and optimism.',
    category: 'economics',
    difficulty: 'beginner',
    relatedTerms: ['Bear Market', 'Market Cycles', 'Market Sentiment']
  },
  {
    id: 'market-correction',
    term: 'Market Correction',
    definition: 'A decline of 10% to 20% in stock prices from recent highs, considered a normal part of market cycles.',
    category: 'economics',
    difficulty: 'intermediate',
    relatedTerms: ['Market Volatility', 'Bear Market', 'Market Cycles']
  },
  {
    id: 'blue-chip',
    term: 'Blue Chip Stocks',
    definition: 'Stocks of large, well-established companies with a history of reliable performance and dividend payments.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Large Cap', 'Dividend Stocks', 'Quality Stocks']
  },
  {
    id: 'small-cap',
    term: 'Small Cap',
    definition: 'Companies with relatively small market capitalization, typically between $300 million to $2 billion.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Market Cap', 'Growth Stocks', 'High Risk']
  },
  {
    id: 'large-cap',
    term: 'Large Cap',
    definition: 'Companies with large market capitalization, typically above $10 billion, known for stability and dividends.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Market Cap', 'Blue Chip', 'Stable Investment']
  },
  {
    id: 'futures',
    term: 'Futures Contract',
    definition: 'A standardized contract to buy or sell an asset at a specific price on a future date.',
    category: 'investing',
    difficulty: 'advanced',
    relatedTerms: ['Derivatives', 'Options', 'Speculation']
  },
  {
    id: 'options',
    term: 'Options',
    definition: 'Financial contracts giving the holder the right, but not obligation, to buy or sell an asset at a specific price.',
    category: 'investing',
    difficulty: 'advanced',
    relatedTerms: ['Derivatives', 'Call Option', 'Put Option']
  },
  {
    id: 'margin',
    term: 'Margin Trading',
    definition: 'Borrowing money from a broker to purchase stock, using the investment as collateral for the loan.',
    category: 'investing',
    difficulty: 'advanced',
    relatedTerms: ['Leverage', 'Margin Call', 'Risk Management']
  },
  {
    id: 'short-selling',
    term: 'Short Selling',
    definition: 'Selling borrowed shares expecting the price to fall, then buying them back at a lower price to return to the lender.',
    category: 'investing',
    difficulty: 'advanced',
    relatedTerms: ['Bear Market', 'Speculation', 'Risk Management']
  },
  {
    id: 'yield',
    term: 'Yield',
    definition: 'The income return on an investment, typically expressed as an annual percentage based on cost or current market value.',
    category: 'metrics',
    difficulty: 'beginner',
    relatedTerms: ['Dividend Yield', 'Bond Yield', 'Return']
  },
  {
    id: 'beta',
    term: 'Beta',
    definition: 'A measure of a stock\'s volatility relative to the overall market, where 1.0 equals market volatility.',
    category: 'metrics',
    difficulty: 'advanced',
    relatedTerms: ['Volatility', 'Risk Measurement', 'Market Correlation']
  },
  {
    id: 'alpha',
    term: 'Alpha',
    definition: 'A measure of investment performance compared to a market index, representing excess return above the benchmark.',
    category: 'metrics',
    difficulty: 'advanced',
    relatedTerms: ['Beta', 'Performance Measurement', 'Benchmark']
  },
  {
    id: 'sharpe-ratio',
    term: 'Sharpe Ratio',
    definition: 'A measure of risk-adjusted return, calculated as (Return - Risk-free rate) / Standard deviation.',
    category: 'metrics',
    difficulty: 'advanced',
    relatedTerms: ['Risk-adjusted Return', 'Standard Deviation', 'Performance Measurement']
  },
  {
    id: 'debt-fund',
    term: 'Debt Fund',
    definition: 'Mutual funds that invest primarily in fixed-income securities like bonds, debentures, and government securities.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Bonds', 'Fixed Income', 'Low Risk']
  },
  {
    id: 'equity-fund',
    term: 'Equity Fund',
    definition: 'Mutual funds that invest primarily in stocks, offering potential for high returns but with higher risk.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Stocks', 'Growth Investment', 'High Risk']
  },
  {
    id: 'hybrid-fund',
    term: 'Hybrid Fund',
    definition: 'Mutual funds that invest in both equity and debt instruments to balance risk and return.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Asset Allocation', 'Balanced Fund', 'Diversification']
  },
  {
    id: 'index-fund',
    term: 'Index Fund',
    definition: 'A mutual fund designed to track the performance of a specific market index like Sensex or Nifty.',
    category: 'investing',
    difficulty: 'beginner',
    relatedTerms: ['Passive Investing', 'Market Index', 'Low Cost']
  },
  {
    id: 'active-fund',
    term: 'Active Fund',
    definition: 'A mutual fund where the fund manager actively picks stocks to outperform the market benchmark.',
    category: 'investing',
    difficulty: 'intermediate',
    relatedTerms: ['Fund Manager', 'Stock Picking', 'Higher Fees']
  }
];

export const glossaryCategories = [
  { id: 'all', label: 'All', count: glossaryTerms.length },
  { id: 'investing', label: 'Investing', count: glossaryTerms.filter(t => t.category === 'investing').length },
  { id: 'banking', label: 'Banking', count: glossaryTerms.filter(t => t.category === 'banking').length },
  { id: 'insurance', label: 'Insurance', count: glossaryTerms.filter(t => t.category === 'insurance').length },
  { id: 'economics', label: 'Economics', count: glossaryTerms.filter(t => t.category === 'economics').length },
  { id: 'metrics', label: 'Metrics', count: glossaryTerms.filter(t => t.category === 'metrics').length },
  { id: 'strategy', label: 'Strategy', count: glossaryTerms.filter(t => t.category === 'strategy').length },
];
