import { SIPInput, SIPResult, YearlyBreakdown } from '../types';

/**
 * Calculate SIP future value
 * Formula: FV = P × [((1 + r)^n - 1) / r] × (1 + r)
 * where P = monthly investment, r = monthly rate of return, n = number of months
 */
export function calculateSIP(input: SIPInput): SIPResult {
  const { monthlyInvestment, annualReturnRate, investmentDuration, stepUpPercentage } = input;

  if (stepUpPercentage && stepUpPercentage > 0) {
    return calculateStepUpSIP(input);
  }

  const monthlyRate = annualReturnRate / 100 / 12;
  const months = investmentDuration * 12;

  let futureValue = 0;
  if (monthlyRate === 0) {
    futureValue = monthlyInvestment * months;
  } else {
    futureValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  }

  const totalInvested = monthlyInvestment * months;
  const totalReturns = futureValue - totalInvested;

  const yearlyBreakdown = calculateYearlyBreakdown(
    monthlyInvestment,
    monthlyRate,
    investmentDuration
  );

  return {
    futureValue: Math.round(futureValue * 100) / 100,
    totalInvested: Math.round(totalInvested * 100) / 100,
    totalReturns: Math.round(totalReturns * 100) / 100,
    yearlyBreakdown,
  };
}

/**
 * Calculate Step-up SIP where investment increases annually
 */
function calculateStepUpSIP(input: SIPInput): SIPResult {
  const { monthlyInvestment, annualReturnRate, investmentDuration, stepUpPercentage = 0 } = input;

  const monthlyRate = annualReturnRate / 100 / 12;
  let currentMonthlyInvestment = monthlyInvestment;
  let futureValue = 0;
  let totalInvested = 0;
  const yearlyBreakdown: YearlyBreakdown[] = [];

  for (let year = 1; year <= investmentDuration; year++) {
    let yearStartValue = futureValue;
    
    // Calculate for 12 months with current investment amount
    for (let month = 1; month <= 12; month++) {
      totalInvested += currentMonthlyInvestment;
      futureValue = (futureValue + currentMonthlyInvestment) * (1 + monthlyRate);
    }

    const yearEndValue = futureValue;
    const yearInvested = currentMonthlyInvestment * 12;
    const yearReturns = yearEndValue - yearStartValue - yearInvested;

    yearlyBreakdown.push({
      year,
      invested: Math.round(totalInvested * 100) / 100,
      value: Math.round(yearEndValue * 100) / 100,
      returns: Math.round((yearEndValue - totalInvested) * 100) / 100,
    });

    // Increase investment for next year
    currentMonthlyInvestment = currentMonthlyInvestment * (1 + stepUpPercentage / 100);
  }

  const totalReturns = futureValue - totalInvested;

  return {
    futureValue: Math.round(futureValue * 100) / 100,
    totalInvested: Math.round(totalInvested * 100) / 100,
    totalReturns: Math.round(totalReturns * 100) / 100,
    yearlyBreakdown,
  };
}

/**
 * Calculate yearly breakdown for regular SIP
 */
function calculateYearlyBreakdown(
  monthlyInvestment: number,
  monthlyRate: number,
  years: number
): YearlyBreakdown[] {
  const breakdown: YearlyBreakdown[] = [];
  let totalInvested = 0;
  let futureValue = 0;

  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      totalInvested += monthlyInvestment;
      futureValue = (futureValue + monthlyInvestment) * (1 + monthlyRate);
    }

    breakdown.push({
      year,
      invested: Math.round(totalInvested * 100) / 100,
      value: Math.round(futureValue * 100) / 100,
      returns: Math.round((futureValue - totalInvested) * 100) / 100,
    });
  }

  return breakdown;
}

/**
 * Calculate required monthly investment to reach a goal
 */
export function calculateGoalBasedSIP(
  goalAmount: number,
  annualReturnRate: number,
  investmentDuration: number,
  stepUpPercentage: number = 0
): number {
  const monthlyRate = annualReturnRate / 100 / 12;
  const months = investmentDuration * 12;

  if (stepUpPercentage > 0) {
    // For step-up SIP, use iterative approach
    let low = 100;
    let high = goalAmount / months;
    let requiredInvestment = 0;

    while (high - low > 0.01) {
      const mid = (low + high) / 2;
      const result = calculateStepUpSIP({
        monthlyInvestment: mid,
        annualReturnRate,
        investmentDuration,
        stepUpPercentage,
      });

      if (result.futureValue < goalAmount) {
        low = mid;
      } else {
        high = mid;
        requiredInvestment = mid;
      }
    }

    return Math.ceil(requiredInvestment);
  }

  // Regular SIP formula rearranged to solve for P
  // P = FV / [((1 + r)^n - 1) / r × (1 + r)]
  if (monthlyRate === 0) {
    return Math.ceil(goalAmount / months);
  }

  const requiredInvestment =
    goalAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

  return Math.ceil(requiredInvestment);
}

/**
 * Validate SIP input
 */
export function validateSIPInput(input: Partial<SIPInput>): string[] {
  const errors: string[] = [];

  if (!input.monthlyInvestment || input.monthlyInvestment <= 0) {
    errors.push('Monthly investment must be greater than 0');
  }

  if (input.annualReturnRate === undefined || input.annualReturnRate < 0) {
    errors.push('Annual return rate must be 0 or greater');
  }

  if (!input.investmentDuration || input.investmentDuration <= 0) {
    errors.push('Investment duration must be greater than 0');
  }

  if (input.stepUpPercentage !== undefined && input.stepUpPercentage < 0) {
    errors.push('Step-up percentage cannot be negative');
  }

  if (input.goalAmount !== undefined && input.goalAmount <= 0) {
    errors.push('Goal amount must be greater than 0');
  }

  return errors;
}
