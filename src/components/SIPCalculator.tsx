import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { calculateSIP, calculateGoalBasedSIP, validateSIPInput } from '../utils/sipCalculations';
import { SIPInput, SIPResult } from '../types';

export default function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState('10000');
  const [annualReturnRate, setAnnualReturnRate] = useState('12');
  const [investmentDuration, setInvestmentDuration] = useState('10');
  const [stepUpPercentage, setStepUpPercentage] = useState('0');
  const [goalAmount, setGoalAmount] = useState('');
  const [enableStepUp, setEnableStepUp] = useState(false);
  const [enableGoalBased, setEnableGoalBased] = useState(false);
  const [result, setResult] = useState<SIPResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    calculateResults();
  }, [
    monthlyInvestment,
    annualReturnRate,
    investmentDuration,
    stepUpPercentage,
    goalAmount,
    enableStepUp,
    enableGoalBased,
  ]);

  const calculateResults = () => {
    const input: Partial<SIPInput> = {
      monthlyInvestment: parseFloat(monthlyInvestment) || 0,
      annualReturnRate: parseFloat(annualReturnRate) || 0,
      investmentDuration: parseFloat(investmentDuration) || 0,
      stepUpPercentage: enableStepUp ? parseFloat(stepUpPercentage) || 0 : 0,
      goalAmount: enableGoalBased ? parseFloat(goalAmount) || 0 : undefined,
    };

    const validationErrors = validateSIPInput(input);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setErrors([]);

    // Goal-based calculation
    if (enableGoalBased && input.goalAmount && input.goalAmount > 0) {
      const requiredInvestment = calculateGoalBasedSIP(
        input.goalAmount,
        input.annualReturnRate!,
        input.investmentDuration!,
        enableStepUp ? input.stepUpPercentage || 0 : 0
      );
      setMonthlyInvestment(requiredInvestment.toString());
      return;
    }

    // Regular SIP calculation
    const sipResult = calculateSIP(input as SIPInput);
    setResult(sipResult);
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>SIP Calculator</Text>

        {/* Goal-Based Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>Goal-Based Calculation</Text>
          <Switch
            value={enableGoalBased}
            onValueChange={setEnableGoalBased}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={enableGoalBased ? '#007AFF' : '#f4f3f4'}
          />
        </View>

        {/* Goal Amount Input (if enabled) */}
        {enableGoalBased && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Goal Amount (₹)</Text>
            <TextInput
              style={styles.input}
              value={goalAmount}
              onChangeText={setGoalAmount}
              keyboardType="numeric"
              placeholder="Enter target amount"
            />
          </View>
        )}

        {/* Monthly Investment */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {enableGoalBased ? 'Required Monthly Investment (₹)' : 'Monthly Investment (₹)'}
          </Text>
          <TextInput
            style={[styles.input, enableGoalBased && styles.inputDisabled]}
            value={monthlyInvestment}
            onChangeText={setMonthlyInvestment}
            keyboardType="numeric"
            editable={!enableGoalBased}
            placeholder="Enter monthly investment"
          />
        </View>

        {/* Annual Return Rate */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Expected Annual Return Rate (%)</Text>
          <TextInput
            style={styles.input}
            value={annualReturnRate}
            onChangeText={setAnnualReturnRate}
            keyboardType="numeric"
            placeholder="Enter return rate"
          />
        </View>

        {/* Investment Duration */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Investment Duration (Years)</Text>
          <TextInput
            style={styles.input}
            value={investmentDuration}
            onChangeText={setInvestmentDuration}
            keyboardType="numeric"
            placeholder="Enter duration"
          />
        </View>

        {/* Step-Up Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>Enable Step-Up SIP</Text>
          <Switch
            value={enableStepUp}
            onValueChange={setEnableStepUp}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={enableStepUp ? '#007AFF' : '#f4f3f4'}
          />
        </View>

        {/* Step-Up Percentage */}
        {enableStepUp && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Annual Step-Up (%)</Text>
            <TextInput
              style={styles.input}
              value={stepUpPercentage}
              onChangeText={setStepUpPercentage}
              keyboardType="numeric"
              placeholder="Enter step-up percentage"
            />
          </View>
        )}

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
        {result && !enableGoalBased && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Results</Text>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Future Value</Text>
              <Text style={styles.resultValue}>{formatCurrency(result.futureValue)}</Text>
            </View>

            <View style={styles.resultRow}>
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Total Invested</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.totalInvested)}
                </Text>
              </View>

              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Total Returns</Text>
                <Text style={styles.resultValueSecondary}>
                  {formatCurrency(result.totalReturns)}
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
                      <Text style={styles.breakdownHeaderText}>Invested</Text>
                      <Text style={styles.breakdownHeaderText}>Value</Text>
                      <Text style={styles.breakdownHeaderText}>Returns</Text>
                    </View>
                    {result.yearlyBreakdown.map((item) => (
                      <View key={item.year} style={styles.breakdownRow}>
                        <Text style={styles.breakdownCell}>{item.year}</Text>
                        <Text style={styles.breakdownCell}>
                          {formatCurrency(item.invested)}
                        </Text>
                        <Text style={styles.breakdownCell}>{formatCurrency(item.value)}</Text>
                        <Text style={styles.breakdownCell}>
                          {formatCurrency(item.returns)}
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
  inputDisabled: {
    backgroundColor: '#f0f0f0',
    color: '#999',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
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
    color: '#007AFF',
  },
  resultValueSecondary: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  breakdownButton: {
    backgroundColor: '#007AFF',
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
    borderBottomColor: '#007AFF',
    marginBottom: 8,
  },
  breakdownHeaderText: {
    flex: 1,
    fontSize: 14,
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
    fontSize: 13,
    color: '#555',
    textAlign: 'center',
  },
});
