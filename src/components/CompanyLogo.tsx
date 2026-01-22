import React from 'react';
import { View, Image, Text, StyleSheet, ImageSourcePropType } from 'react-native';

interface CompanyLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  companyName?: string;
}

export default function CompanyLogo({ 
  size = 'medium', 
  showText = true,
  companyName = 'Your Company'
}: CompanyLogoProps) {
  const sizes = {
    small: { width: 120, height: 40, fontSize: 16 },
    medium: { width: 180, height: 60, fontSize: 20 },
    large: { width: 240, height: 80, fontSize: 24 },
  };

  const currentSize = sizes[size];

  // Load your company logo
  try {
    const logo = require('../../assets/images/logos/logo.png');
    return (
      <View style={styles.container}>
        <Image
          source={logo}
          style={{
            width: currentSize.width,
            height: currentSize.height,
          }}
          resizeMode="contain"
        />
      </View>
    );
  } catch (error) {
    // Fallback to text logo if image not found
    console.log('Logo image not found, using text fallback');
  }

  // Text-based logo (fallback)
  return (
    <View style={styles.container}>
      <View style={[styles.logoPlaceholder, { height: currentSize.height }]}>
        {showText && (
          <Text style={[styles.logoText, { fontSize: currentSize.fontSize }]}>
            {companyName}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  logoText: {
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
});
