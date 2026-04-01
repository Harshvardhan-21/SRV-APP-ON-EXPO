import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform, Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ScanScreen } from './src/screens/ScanScreen';
import { RewardsScreen } from './src/screens/RewardsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ProductScreen } from './src/screens/ProductScreen';
import { WalletScreen } from './src/screens/WalletScreen';
import { Colors } from './src/styles/theme';

type Screen = 'onboarding' | 'home' | 'scan' | 'rewards' | 'profile' | 'product' | 'wallet';

function ScanButton({ isActive, onPress }: { isActive: boolean; onPress: () => void }) {
  const pulse = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pulse, { toValue: 1.08, duration: 700, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 700, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.7, duration: 700, useNativeDriver: true }),
        ]),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <TouchableOpacity onPress={onPress} style={styles.scanWrapper} activeOpacity={0.85}>
      {/* Pulsing ring */}
      <Animated.View
        style={[
          styles.scanPulseRing,
          { transform: [{ scale: pulse }], opacity },
        ]}
      />
      <View style={[styles.scanBtn, isActive && styles.scanBtnActive]}>
        <Ionicons name="qr-code-outline" size={26} color="#fff" />
      </View>
      <Text style={styles.scanLabel}>SCAN</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [showOnboarding, setShowOnboarding] = useState(true);

  const handleGetStarted = () => {
    setShowOnboarding(false);
    setCurrentScreen('home');
  };

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  if (showOnboarding && currentScreen === 'onboarding') {
    return (
      <>
        <StatusBar style="light" />
        <OnboardingScreen onGetStarted={handleGetStarted} />
      </>
    );
  }

  type NavItem = { id: Screen; label: string; icon: string; iconActive?: string; isScan?: boolean };
  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: 'home-outline', iconActive: 'home' },
    { id: 'product', label: 'Product', icon: 'cube-outline', iconActive: 'cube' },
    { id: 'scan', label: 'SCAN', icon: 'qr-code-outline', isScan: true },
    { id: 'rewards', label: 'Gift Store', icon: 'gift-outline', iconActive: 'gift' },
    { id: 'profile', label: 'More', icon: 'grid-outline', iconActive: 'grid' },
  ];

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen onNavigate={navigate} />;
      case 'scan': return <ScanScreen onNavigate={navigate} />;
      case 'rewards': return <RewardsScreen onNavigate={navigate} />;
      case 'profile': return <ProfileScreen onNavigate={navigate} />;
      case 'product': return <ProductScreen onNavigate={navigate} />;
      case 'wallet': return <WalletScreen onNavigate={navigate} />;
      default: return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.content}>{renderScreen()}</View>

      {/* Bottom Nav */}
      <View style={styles.navbar}>
        <View style={styles.navItems}>
          {navItems.map(item => {
            const isActive = currentScreen === item.id;

            if (item.isScan) {
              return (
                <ScanButton
                  key={item.id}
                  isActive={isActive}
                  onPress={() => navigate('scan')}
                />
              );
            }

            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => navigate(item.id)}
                style={styles.navItem}
                activeOpacity={0.7}
              >
                <View style={[styles.navIconBox, isActive && styles.navIconBoxActive]}>
                  <Ionicons
                    name={(isActive ? item.iconActive ?? item.icon : item.icon) as any}
                    size={20}
                    color={isActive ? Colors.primary : '#B0B0C0'}
                  />
                </View>
                <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                  {item.label}
                </Text>
                <View style={[styles.navDot, isActive && styles.navDotActive]} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1 },

  navbar: {
    backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: '#EDEDF5',
    paddingHorizontal: 8, paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 0 : 8,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12,
    elevation: 12,
  },
  navItems: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around' },
  navItem: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 4 },
  navIconBox: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  navIconBoxActive: { backgroundColor: '#FFF0F0' },
  navLabel: { color: '#B0B0C0', fontSize: 10, fontWeight: '600', letterSpacing: 0.3 },
  navLabelActive: { color: Colors.primary },
  navDot: { height: 4, width: 0, borderRadius: 2, backgroundColor: Colors.primary },
  navDotActive: { width: 20 },

  // Scan button with pulse
  scanWrapper: { alignItems: 'center', gap: 4, marginBottom: 4, marginTop: -28 },
  scanPulseRing: {
    position: 'absolute',
    top: -4, left: -4,
    width: 68, height: 68,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    zIndex: 0,
  },
  scanBtn: {
    width: 60, height: 60, borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.5, shadowRadius: 14,
    elevation: 14,
    zIndex: 1,
  },
  scanBtnActive: { backgroundColor: '#e85555' },
  scanLabel: { color: Colors.primary, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
});