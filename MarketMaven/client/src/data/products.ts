export interface FinancialProduct {
  id: string;
  name: string;
  category: 'investment' | 'savings' | 'insurance';
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  expectedReturns: string;
  liquidity: 'low' | 'medium' | 'high';
  lockInPeriod: string;
  minInvestment: string;
  taxBenefits: boolean;
  pros: string[];
  cons: string[];
  suitableFor: string[];
}

export const financialProducts: FinancialProduct[] = [
  {
    id: 'fixed-deposit',
    name: 'Fixed Deposit (FD)',
    category: 'savings',
    description: 'A traditional savings product offering guaranteed returns for a fixed period.',
    riskLevel: 'low',
    expectedReturns: '5-7% p.a.',
    liquidity: 'low',
    lockInPeriod: '1-5 years',
    minInvestment: '₹1,000',
    taxBenefits: false,
    pros: [
      'Guaranteed returns',
      'Capital protection',
      'Predictable income',
      'Low minimum investment'
    ],
    cons: [
      'Returns may not beat inflation',
      'Early withdrawal penalties',
      'Tax on interest earned',
      'No liquidity during tenure'
    ],
    suitableFor: [
      'Conservative investors',
      'Short-term goals',
      'Emergency fund parking',
      'Senior citizens'
    ]
  },
  {
    id: 'mutual-fund-sip',
    name: 'Mutual Fund SIP',
    category: 'investment',
    description: 'Systematic investment in diversified mutual funds through regular monthly contributions.',
    riskLevel: 'medium',
    expectedReturns: '10-15% p.a.',
    liquidity: 'high',
    lockInPeriod: 'None (ELSS: 3 years)',
    minInvestment: '₹500',
    taxBenefits: true,
    pros: [
      'Professional management',
      'Diversification',
      'Rupee cost averaging',
      'High liquidity',
      'Tax benefits (ELSS)'
    ],
    cons: [
      'Market risk',
      'Fund management fees',
      'No guaranteed returns',
      'Requires research'
    ],
    suitableFor: [
      'Long-term wealth creation',
      'First-time investors',
      'Goal-based investing',
      'Tax saving'
    ]
  },
  {
    id: 'direct-stocks',
    name: 'Direct Stocks',
    category: 'investment',
    description: 'Direct investment in individual company shares listed on stock exchanges.',
    riskLevel: 'high',
    expectedReturns: 'Variable (can be 15%+ or negative)',
    liquidity: 'high',
    lockInPeriod: 'None',
    minInvestment: '₹1 (price of 1 share)',
    taxBenefits: false,
    pros: [
      'High return potential',
      'Direct ownership',
      'No fund management fees',
      'Voting rights',
      'Dividend income'
    ],
    cons: [
      'High risk',
      'Requires extensive research',
      'Emotional decision making',
      'Concentration risk',
      'Time intensive'
    ],
    suitableFor: [
      'Experienced investors',
      'High risk tolerance',
      'Active portfolio management',
      'Long-term wealth creation'
    ]
  },
  {
    id: 'ppf',
    name: 'Public Provident Fund (PPF)',
    category: 'savings',
    description: 'Government-backed long-term savings scheme with tax benefits and guaranteed returns.',
    riskLevel: 'low',
    expectedReturns: '7-8% p.a.',
    liquidity: 'low',
    lockInPeriod: '15 years',
    minInvestment: '₹500',
    taxBenefits: true,
    pros: [
      'EEE tax status',
      'Government guarantee',
      'Compound interest',
      'Partial withdrawal after 7 years',
      'Loan facility'
    ],
    cons: [
      'Long lock-in period',
      'Limited annual contribution (₹1.5L)',
      'Lower liquidity',
      'Returns may not beat inflation'
    ],
    suitableFor: [
      'Long-term retirement planning',
      'Tax saving',
      'Conservative investors',
      'Disciplined savers'
    ]
  },
  {
    id: 'nps',
    name: 'National Pension System (NPS)',
    category: 'investment',
    description: 'Market-linked retirement savings scheme with tax benefits and professional fund management.',
    riskLevel: 'medium',
    expectedReturns: '8-12% p.a.',
    liquidity: 'low',
    lockInPeriod: 'Until age 60',
    minInvestment: '₹500',
    taxBenefits: true,
    pros: [
      'Low cost structure',
      'Additional tax benefit under 80CCD(1B)',
      'Professional management',
      'Flexible asset allocation',
      'Pension at retirement'
    ],
    cons: [
      'Long lock-in until 60',
      'Market risk',
      'Mandatory annuity purchase',
      'Limited withdrawal options'
    ],
    suitableFor: [
      'Retirement planning',
      'Tax saving',
      'Government employees',
      'Long-term investors'
    ]
  },
  {
    id: 'term-insurance',
    name: 'Term Life Insurance',
    category: 'insurance',
    description: 'Pure life insurance providing high coverage at low cost for a specific term.',
    riskLevel: 'low',
    expectedReturns: 'Protection (no returns)',
    liquidity: 'low',
    lockInPeriod: 'Policy term',
    minInvestment: '₹200/month',
    taxBenefits: true,
    pros: [
      'High coverage at low cost',
      'Pure protection',
      'Tax benefits on premiums',
      'Flexible tenure',
      'Add-on riders available'
    ],
    cons: [
      'No maturity benefit',
      'Premium not returned',
      'Coverage ends with term',
      'Medical tests required'
    ],
    suitableFor: [
      'Income earners with dependents',
      'Young individuals',
      'High coverage needs',
      'Debt protection'
    ]
  },
  {
    id: 'health-insurance',
    name: 'Health Insurance',
    category: 'insurance',
    description: 'Medical insurance covering hospitalization and treatment expenses.',
    riskLevel: 'low',
    expectedReturns: 'Protection (no returns)',
    liquidity: 'high',
    lockInPeriod: '1 year renewable',
    minInvestment: '₹500/month',
    taxBenefits: true,
    pros: [
      'Medical expense coverage',
      'Cashless treatment',
      'Tax benefits',
      'Family coverage options',
      'Critical illness riders'
    ],
    cons: [
      'Premium increases with age',
      'Waiting periods',
      'Exclusions and limitations',
      'No investment returns'
    ],
    suitableFor: [
      'Everyone',
      'Family protection',
      'Medical emergency preparation',
      'Tax planning'
    ]
  },
  {
    id: 'gold-etf',
    name: 'Gold ETF',
    category: 'investment',
    description: 'Exchange-traded funds that track gold prices, providing exposure to gold without physical ownership.',
    riskLevel: 'medium',
    expectedReturns: 'Tracks gold price (8-10% historical)',
    liquidity: 'high',
    lockInPeriod: 'None',
    minInvestment: '₹1,000',
    taxBenefits: false,
    pros: [
      'Inflation hedge',
      'Portfolio diversification',
      'No storage costs',
      'High liquidity',
      'Transparent pricing'
    ],
    cons: [
      'No dividend income',
      'Price volatility',
      'Expense ratio',
      'Dependent on gold prices'
    ],
    suitableFor: [
      'Inflation protection',
      'Portfolio diversification',
      'Alternative investment',
      'Medium-term investment'
    ]
  },
  {
    id: 'corporate-bonds',
    name: 'Corporate Bonds',
    category: 'investment',
    description: 'Debt securities issued by companies offering fixed interest payments.',
    riskLevel: 'medium',
    expectedReturns: '6-9% p.a.',
    liquidity: 'medium',
    lockInPeriod: '1-10 years',
    minInvestment: '₹10,000',
    taxBenefits: false,
    pros: [
      'Fixed income stream',
      'Higher returns than FDs',
      'Predictable returns',
      'Portfolio diversification'
    ],
    cons: [
      'Credit risk',
      'Interest rate risk',
      'Limited liquidity',
      'Default risk'
    ],
    suitableFor: [
      'Income-focused investors',
      'Conservative to moderate risk appetite',
      'Portfolio diversification',
      'Regular income needs'
    ]
  },
  {
    id: 'real-estate',
    name: 'Real Estate Investment',
    category: 'investment',
    description: 'Direct property investment or REITs for real estate exposure.',
    riskLevel: 'medium',
    expectedReturns: '8-12% p.a. (including rental yield)',
    liquidity: 'low',
    lockInPeriod: 'None (but illiquid)',
    minInvestment: '₹25 lakhs+ (direct), ₹10,000 (REITs)',
    taxBenefits: true,
    pros: [
      'Tangible asset',
      'Rental income',
      'Inflation hedge',
      'Tax benefits',
      'Capital appreciation'
    ],
    cons: [
      'High capital requirement',
      'Low liquidity',
      'Maintenance costs',
      'Market cycles',
      'Location risk'
    ],
    suitableFor: [
      'High net worth individuals',
      'Long-term investment',
      'Inflation protection',
      'Diversification'
    ]
  }
];

export const productCategories = [
  { id: 'all', label: 'All Products', count: financialProducts.length },
  { id: 'investment', label: 'Investment', count: financialProducts.filter(p => p.category === 'investment').length },
  { id: 'savings', label: 'Savings', count: financialProducts.filter(p => p.category === 'savings').length },
  { id: 'insurance', label: 'Insurance', count: financialProducts.filter(p => p.category === 'insurance').length },
];

export const comparisonMatrix = [
  {
    category: 'Returns',
    fixedDeposit: '5-7% (Guaranteed)',
    mutualFundSIP: '10-15% (Market-linked)',
    directStocks: '15%+ (High variance)',
    ppf: '7-8% (Government backed)',
    nps: '8-12% (Market-linked)'
  },
  {
    category: 'Risk Level',
    fixedDeposit: 'Very Low',
    mutualFundSIP: 'Medium',
    directStocks: 'High',
    ppf: 'Very Low',
    nps: 'Medium'
  },
  {
    category: 'Liquidity',
    fixedDeposit: 'Low (Penalty on early exit)',
    mutualFundSIP: 'High (Exit load may apply)',
    directStocks: 'Very High',
    ppf: 'Low (15-year lock-in)',
    nps: 'Very Low (Until age 60)'
  },
  {
    category: 'Tax Benefits',
    fixedDeposit: 'No (Tax on interest)',
    mutualFundSIP: 'Yes (ELSS funds)',
    directStocks: 'LTCG tax benefits',
    ppf: 'EEE Status',
    nps: 'Yes (80C + 80CCD1B)'
  },
  {
    category: 'Minimum Investment',
    fixedDeposit: '₹1,000',
    mutualFundSIP: '₹500/month',
    directStocks: 'Price of 1 share',
    ppf: '₹500/year',
    nps: '₹500/year'
  }
];
