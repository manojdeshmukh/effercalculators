import { CompoundInput, CompoundResult, CompoundYearlyBreakdown, CompoundingFrequency } from '../types';

/**
 * Get the number of compounding periods per year
 */
function getCompoundingPeriodsPerYear(frequency: CompoundingFrequency): number {
  switch (frequency) {
    case 'monthly':
      return 12;
    case 'quarterly':
      return 4;
    case 'semiannually':
      return 2;
    case 'annually':
      return 1;
    default:
      return 12;
  }
}

/**
 * Calculate compound interest
 * Formula: A = P(1 + r/n)^(nt)
 * where P = principal, r = annual rate, n = compounding frequency, t = time in years
 */
export function calculateCompoundInterest(input: CompoundInput): CompoundResult {
  const {
    principal,
    annualInterestRate,
    timePeriod,
    compoundingFrequency,
    monthlyContribution = 0,
    yearlyContribution = 0,
  } = input;

  const n = getCompoundingPeriodsPerYear(compoundingFrequency);
  const r = annualInterestRate / 100;
  const periodRate = r / n;

  let principalValue = principal;
  let contributionValue = 0;
  let totalContributions = 0;

  const yearlyBreakdown: CompoundYearlyBreakdown[] = [];

  for (let year = 1; year <= timePeriod; year++) {
    // Add yearly contribution at the beginning of the year
    if (yearlyContribution > 0) {
      contributionValue += yearlyContribution;
      totalContributions += yearlyContribution;
    }

    // Calculate for each compounding period in the year
    for (let period = 1; period <= n; period++) {
      // Add monthly contribution if applicable
      if (monthlyContribution > 0 && compoundingFrequency === 'monthly') {
        contributionValue += monthlyContribution;
        totalContributions += monthlyContribution;
      }

      // Apply compound interest
      principalValue = principalValue * (1 + periodRate);
      contributionValue = contributionValue * (1 + periodRate);
    }

    const totalValue = principalValue + contributionValue;
    const interestEarned = totalValue - principal - totalContributions;

    yearlyBreakdown.push({
      year,
      principalValue: Math.round(principalValue * 100) / 100,
      contributionValue: Math.round(contributionValue * 100) / 100,
      totalValue: Math.round(totalValue * 100) / 100,
      interestEarned: Math.round(interestEarned * 100) / 100,
    });
  }

  const finalAmount = principalValue + contributionValue;
  const interestEarned = finalAmount - principal - totalContributions;

  return {
    finalAmount: Math.round(finalAmount * 100) / 100,
    totalContributions: Math.round(totalContributions * 100) / 100,
    interestEarned: Math.round(interestEarned * 100) / 100,
    principalGrowth: Math.round(principalValue * 100) / 100,
    contributionGrowth: Math.round(contributionValue * 100) / 100,
    yearlyBreakdown,
  };
}

/**
 * Calculate simple compound interest (without contributions)
 * Formula: A = P(1 + r/n)^(nt)
 */
export function calculateSimpleCompound(
  principal: number,
  annualInterestRate: number,
  timePeriod: number,
  compoundingFrequency: CompoundingFrequency
): number {
  const n = getCompoundingPeriodsPerYear(compoundingFrequency);
  const r = annualInterestRate / 100;
  const t = timePeriod;

  const finalAmount = principal * Math.pow(1 + r / n, n * t);
  return Math.round(finalAmount * 100) / 100;
}

/**
 * Calculate future value of an annuity (for contributions)
 * Formula: FV = PMT × [((1 + r)^n - 1) / r]
 */
export function calculateAnnuityFutureValue(
  payment: number,
  rate: number,
  periods: number
): number {
  if (rate === 0) {
    return payment * periods;
  }

  const fv = payment * ((Math.pow(1 + rate, periods) - 1) / rate);
  return Math.round(fv * 100) / 100;
}

/**
 * Calculate effective annual rate
 */
export function calculateEffectiveAnnualRate(
  nominalRate: number,
  compoundingFrequency: CompoundingFrequency
): number {
  const n = getCompoundingPeriodsPerYear(compoundingFrequency);
  const r = nominalRate / 100;

  const ear = (Math.pow(1 + r / n, n) - 1) * 100;
  return Math.round(ear * 100) / 100;
}

/**
 * Validate compound interest input
 */
export function validateCompoundInput(input: Partial<CompoundInput>): string[] {
  const errors: string[] = [];

  if (!input.principal || input.principal <= 0) {
    errors.push('Principal amount must be greater than 0');
  }

  if (input.annualInterestRate === undefined || input.annualInterestRate < 0) {
    errors.push('Annual interest rate must be 0 or greater');
  }

  if (!input.timePeriod || input.timePeriod <= 0) {
    errors.push('Time period must be greater than 0');
  }

  if (!input.compoundingFrequency) {
    errors.push('Compounding frequency is required');
  }

  if (input.monthlyContribution !== undefined && input.monthlyContribution < 0) {
    errors.push('Monthly contribution cannot be negative');
  }

  if (input.yearlyContribution !== undefined && input.yearlyContribution < 0) {
    errors.push('Yearly contribution cannot be negative');
  }

  if (
    input.monthlyContribution &&
    input.monthlyContribution > 0 &&
    input.compoundingFrequency !== 'monthly'
  ) {
    errors.push('Monthly contributions are only supported with monthly compounding frequency');
  }

  return errors;
}

/**
 * Get compounding frequency display name
 */
export function getCompoundingFrequencyLabel(frequency: CompoundingFrequency): string {
  switch (frequency) {
    case 'monthly':
      return 'Monthly';
    case 'quarterly':
      return 'Quarterly';
    case 'semiannually':
      return 'Semi-annually';
    case 'annually':
      return 'Annually';
    default:
      return frequency;
  }
}
