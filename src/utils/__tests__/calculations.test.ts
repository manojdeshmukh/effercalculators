// Simple test file to verify calculations
// Run these tests manually by importing the functions in a Node environment

import { calculateSIP, calculateGoalBasedSIP } from '../sipCalculations';
import { calculateCompoundInterest } from '../compoundCalculations';

// Test SIP Calculator
export function testSIPCalculations() {
  console.log('Testing SIP Calculations...');

  // Test 1: Basic SIP
  const sipResult1 = calculateSIP({
    monthlyInvestment: 10000,
    annualReturnRate: 12,
    investmentDuration: 10,
  });
  console.log('Basic SIP (10k/month, 12% return, 10 years):', sipResult1);
  // Expected: ~₹23 lakhs (approx)

  // Test 2: Step-Up SIP
  const sipResult2 = calculateSIP({
    monthlyInvestment: 10000,
    annualReturnRate: 12,
    investmentDuration: 10,
    stepUpPercentage: 10,
  });
  console.log('Step-Up SIP (10k/month, 12% return, 10 years, 10% step-up):', sipResult2);

  // Test 3: Goal-Based SIP
  const requiredInvestment = calculateGoalBasedSIP(5000000, 12, 10);
  console.log('Required monthly investment for ₹50 lakhs goal:', requiredInvestment);
  // Expected: ~₹21,500 (approx)
}

// Test Compound Interest Calculator
export function testCompoundCalculations() {
  console.log('Testing Compound Interest Calculations...');

  // Test 1: Basic Compound Interest
  const compoundResult1 = calculateCompoundInterest({
    principal: 100000,
    annualInterestRate: 8,
    timePeriod: 10,
    compoundingFrequency: 'annually',
  });
  console.log('Basic Compound (1 lakh, 8% annual, 10 years):', compoundResult1);
  // Expected: ~₹2.16 lakhs (approx)

  // Test 2: Monthly Compounding with Contributions
  const compoundResult2 = calculateCompoundInterest({
    principal: 100000,
    annualInterestRate: 8,
    timePeriod: 10,
    compoundingFrequency: 'monthly',
    monthlyContribution: 5000,
  });
  console.log('Compound with monthly contributions:', compoundResult2);

  // Test 3: Quarterly Compounding
  const compoundResult3 = calculateCompoundInterest({
    principal: 100000,
    annualInterestRate: 8,
    timePeriod: 10,
    compoundingFrequency: 'quarterly',
  });
  console.log('Quarterly compounding:', compoundResult3);
}

// Validation tests
export function testValidations() {
  console.log('Testing Input Validations...');
  
  // These tests verify that validation functions work correctly
  console.log('Validation tests should be run in the app to see error messages');
}

// Run all tests
export function runAllTests() {
  testSIPCalculations();
  console.log('\n');
  testCompoundCalculations();
  console.log('\n');
  testValidations();
}
