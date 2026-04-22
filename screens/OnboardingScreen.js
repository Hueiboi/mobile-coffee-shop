// src/screens/OnboardingScreen.js
import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

const OnboardingScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* 1. Background Image - Hiệu suất cao, phủ toàn màn hình */}
      <ImageBackground 
        source={require('../assets/Onboard.png')} // Đảm bảo cậu có file này
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.contentContainer}>
          
          {/* 2. Text Content - Vị trí cố định phía trên nút */}
          <Text style={styles.title}>Fall in Love with Coffee in Blissful Delight!</Text>
          <Text style={styles.subTitle}>
            Welcome to our cozy coffee corner, where every cup is a delightful for you.
          </Text>

          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.8}
            onPress={() => navigation.replace('Main')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
          
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' }, 
  background: { flex: 1, justifyContent: 'flex-end' },
  contentContainer: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    alignItems: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '700', 
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  subTitle: {
    fontSize: 14,
    color: '#A9A9A9',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 15, 
  },
  button: {
    backgroundColor: '#C67C4E', 
    width: '100%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OnboardingScreen;