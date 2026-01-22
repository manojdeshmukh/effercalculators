// SIP Calculator Types
export interface SIPInput {
  monthlyInvestment: number;
  annualReturnRate: number;
  investmentDuration: number;
  stepUpPercentage?: number;
  goalAmount?: number;
}

export interface SIPResult {
  futureValue: number;
  totalInvested: number;
  totalReturns: number;
  yearlyBreakdown?: YearlyBreakdown[];
}

export interface YearlyBreakdown {
  year: number;
  invested: number;
  value: number;
  returns: number;
}

// Compound Interest Calculator Types
export type CompoundingFrequency = 'monthly' | 'quarterly' | 'semiannually' | 'annually';

export interface CompoundInput {
  principal: number;
  annualInterestRate: number;
  timePeriod: number;
  compoundingFrequency: CompoundingFrequency;
  monthlyContribution?: number;
  yearlyContribution?: number;
}

export interface CompoundResult {
  finalAmount: number;
  totalContributions: number;
  interestEarned: number;
  principalGrowth: number;
  contributionGrowth: number;
  yearlyBreakdown?: CompoundYearlyBreakdown[];
}

export interface CompoundYearlyBreakdown {
  year: number;
  principalValue: number;
  contributionValue: number;
  totalValue: number;
  interestEarned: number;
}
