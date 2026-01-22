import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  calculateCompoundInterest,
  validateCompoundInput,
  getCompoundingFrequencyLabel,
} from '../utils/compoundCalculations';
import { CompoundInput, CompoundResult, CompoundingFrequency } from '../types';

const COMPOUNDING_FREQUENCIES: CompoundingFrequency[] = [
  'monthly',
  'quarterly',
  'semiannually',
  'annually',
];

export default function CompoundCalculator() {
  const [principal, setPrincipal] = useState('100000');
  const [annualInterestRate, setAnnualInterestRate] = useState('8');
  const [timePeriod, setTimePeriod] = useState('10');
  const [compoundingFrequency, setCompoundingFrequency] =
    useState<CompoundingFrequency>('monthly');
  const [monthlyContribution, setMonthlyContribution] = useState('0');
  const [yearlyContribution, setYearlyContribution] = useState('0');
  const [result, setResult] = useState<CompoundResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    calculateResults();
  }, [
    principal,
    annualInterestRate,
    timePeriod,
    compoundingFrequency,
    monthlyContribution,
    yearlyContribution,
  ]);

  const calculateResults = () => {
    const input: Partial<CompoundInput> = {
      principal: parseFloat(principal) || 0,
      annualInterestRate: parseFloat(annualInterestRate) || 0,
      timePeriod: parseFloat(timePeriod) || 0,
      compoundingFrequency,
      monthlyContribution: parseFloat(monthlyContribution) || 0,
      yearlyContribution: parseFloat(yearlyContribution) || 0,
    };

    const validationErrors = validateCompoundInput(input);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setErrors([]);

    const compoundResult = calculateCompoundInterest(input as CompoundInput);
    setResult(compoundResult);
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number, total: number): string => {
    if (total === 0) return '0%';
    return `${((value / total) * 100).toFixed(1)}%`;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Compound Interest Calculator</Text>

        {/* Principal Amount */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Principal Amount (₹)</Text>
          <TextInput
            style={styles.input}
            value={principal}
            onChangeText={setPrincipal}
            keyboardType="numeric"
            placeholder="Enter principal amount"
          />
        </View>

        {/* Annual Interest Rate */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Annual Interest Rate (%)</Text>
          <TextInput
            style={styles.input}
            value={annualInterestRate}
            onChangeText={setAnnualInterestRate}
            keyboardType="numeric"
            placeholder="Enter interest rate"
          />
        </View>

        {/* Time Period */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Time Period (Years)</Text>
          <TextInput
            style={styles.input}
            value={timePeriod}
            onChangeText={setTimePeriod}
            keyboardType="numeric"
            placeholder="Enter time period"
          />
        </View>

        {/* Compounding Frequency */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Compounding Frequency</Text>
          <View style={styles.frequencyContainer}>
            {COMPOUNDING_FREQUENCIES.map((freq) => (
              <TouchableOpacity
                key={freq}
                style={[
                  styles.frequencyButton,
                  compoundingFrequency === freq && styles.frequencyButtonActive,
                ]}
                onPress={() => {
                  setCompoundingFrequency(freq);
                  if (freq !== 'monthly') {
                    setMonthlyContribution('0');
                  }
                }}
              >
                <Text
                  style={[
                    styles.frequencyButtonText,
                    compoundingFrequency === freq && styles.frequencyButtonTextActive,
                  ]}
                >
                  {getCompoundingFrequencyLabel(freq)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Monthly Contribution */}
        {compoundingFrequency === 'monthly' && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Monthly Contribution (₹) - Optional</Text>
            <TextInput
              style={styles.input}
              value={monthlyContribution}
              onChangeText={setMonthlyContribution}
              keyboardType="numeric"
              placeholder="Enter monthly contribution"
            />
          </View>
        )}

        {/* Yearly Contribution */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Yearly Contribution (₹) - Optional</Text>
          <TextInput
            style={styles.input}
            value={yearlyContribution}
            onChangeText={setYearlyContribution}
            keyboardType="numeric"
            placeholder="Enter yearly contribution"
          />
        </View>

        {/* Errors */}
        {errors.length > 0 && (
          <View style={styles.errorContainer}>
            {errors.map((error, index) => (
              <Text key={index} style={styles.errorText}>
                • {error}
              </Text>
            ))}
          </View>
        )}

        {/* Results */}
        {result && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Results</Text>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Final Amount</Text>
              <Text style={styles.resultValue}>{formatCurrency(result.finalAmount)}</Text>
            </View>

            <View style={styles.resultRow}>
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Principal Growth</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.principalGrowth)}
                </Text>
                <Text style={styles.resultPercentage}>
                  {formatPercentage(result.principalGrowth, result.finalAmount)}
                </Text>
              </View>

              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Contribution Growth</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.contributionGrowth)}
                </Text>
                <Text style={styles.resultPercentage}>
                  {formatPercentage(result.contributionGrowth, result.finalAmount)}
                </Text>
              </View>
            </View>

            <View style={styles.resultRow}>
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Total Contributions</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.totalContributions)}
                </Text>
              </View>

              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Interest Earned</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.interestEarned)}
                </Text>
              </View>
            </View>

            {/* Breakdown Toggle */}
            {result.yearlyBreakdown && result.yearlyBreakdown.length > 0 && (
              <>
                <TouchableOpacity
                  style={styles.breakdownButton}
                  onPress={() => setShowBreakdown(!showBreakdown)}
                >
                  <Text style={styles.breakdownButtonText}>
                    {showBreakdown ? 'Hide' : 'Show'} Year-by-Year Breakdown
                  </Text>
                </TouchableOpacity>

                {showBreakdown && (
                  <View style={styles.breakdownContainer}>
                    <View style={styles.breakdownHeader}>
                      <Text style={styles.breakdownHeaderText}>Year</Text>
                      <Text style={styles.breakdownHeaderText}>Principal</Text>
                      <Text style={styles.breakdownHeaderText}>Contribution</Text>
                      <Text style={styles.breakdownHeaderText}>Total Value</Text>
                    </View>
                    {result.yearlyBreakdown.map((item) => (
                      <View key={item.year} style={styles.breakdownRow}>
                        <Text style={styles.breakdownCell}>{item.year}</Text>
                        <Text style={styles.breakdownCell}>
                          {formatCurrency(item.principalValue)}
                        </Text>
                        <Text style={styles.breakdownCell}>
                          {formatCurrency(item.contributionValue)}
                        </Text>
                        <Text style={styles.breakdownCell}>
                          {formatCurrency(item.totalValue)}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 24,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    fontSize: 18,
    color: '#333',
  },
  frequencyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  frequencyButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  frequencyButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  frequencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  frequencyButtonTextActive: {
    color: '#fff',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
    marginBottom: 4,
  },
  resultContainer: {
    marginTop: 24,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  resultCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultRow: {
    flexDirection: 'row',
    gap: 12,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  resultValueSecondary: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  resultPercentage: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  breakdownButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  breakdownButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  breakdownContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
  },
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
    marginBottom: 8,
  },
  breakdownHeaderText: {
    flex: 1,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  breakdownCell: {
    flex: 1,
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
});
