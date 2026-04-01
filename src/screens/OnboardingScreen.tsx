import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, ActivityIndicator, Linking, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Radius } from '../styles/theme';

interface Props {
  onGetStarted: () => void;
}

export function OnboardingScreen({ onGetStarted }: Props) {
  const [step, setStep] = useState<'landing' | 'login'>('landing');
  const [userType, setUserType] = useState<'electrician' | 'dealer'>('electrician');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    if (phone.length < 10) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onGetStarted();
    }, 1400);
  };

  if (step === 'login') {
    return (
      <LinearGradient
        colors={['#0f0f1a', '#1a1a2e', '#16213e']}
        style={styles.loginContainer}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.loginScroll} keyboardShouldPersistTaps="handled">
            {/* Back */}
            <TouchableOpacity onPress={() => setStep('landing')} style={styles.backBtn}>
              <Text style={styles.backBtnText}>←</Text>
            </TouchableOpacity>

            {/* Logo */}
            <View style={styles.logoRow}>
              <LinearGradient colors={['#FF6B6B', '#FF5252']} style={styles.logoBox}>
                <MaterialCommunityIcons name="lightning-bolt" size={28} color="#fff" />
              </LinearGradient>
              <View>
                <Text style={styles.logoTitle}>SRV</Text>
                <Text style={styles.logoSub}>ELECTRICALS</Text>
              </View>
            </View>

            {/* Heading */}
            <Text style={styles.loginHeading}>Welcome Back 👋</Text>
            <Text style={styles.loginSubheading}>Sign in to your smart rewards account</Text>

            {/* Login As label */}
            <Text style={styles.loginLabel}>LOGIN AS</Text>

            {/* Toggle */}
            <View style={styles.toggleRow}>
              {(['electrician', 'dealer'] as const).map(type => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setUserType(type)}
                  style={[
                    styles.toggleBtn,
                    userType === type && styles.toggleBtnActive,
                  ]}
                >
                  <Text style={styles.toggleEmoji}>{type === 'electrician' ? '⚡' : '🏪'}</Text>
                  <Text style={[
                    styles.toggleLabel,
                    userType === type && styles.toggleLabelActive,
                  ]}>
                    {type === 'electrician' ? 'Electrician' : 'Dealer'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Role badge */}
            <View style={[
              styles.roleBadge,
              userType === 'electrician' ? styles.roleBadgeElec : styles.roleBadgeDealer,
            ]}>
              <Text style={[
                styles.roleBadgeText,
                userType === 'electrician' ? styles.roleBadgeTextElec : styles.roleBadgeTextDealer,
              ]}>
                {userType === 'electrician'
                  ? '👷 Scan QR codes on SRV products and earn rewards instantly'
                  : '🏪 Manage your dealership, track orders and grow your business'}
              </Text>
            </View>

            {/* Phone input */}
            <View style={[styles.phoneRow, phone.length > 0 && styles.phoneRowActive]}>
              <Text style={styles.flagCode}>🇮🇳 +91</Text>
              <View style={styles.divider} />
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter your mobile number"
                placeholderTextColor="rgba(255,255,255,0.35)"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={t => setPhone(t.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
              />
              {phone.length === 10 && (
                <Text style={styles.checkMark}>✓</Text>
              )}
            </View>
            <Text style={styles.otpHint}>We'll send an OTP to verify your number</Text>

            {/* Continue Button */}
            <TouchableOpacity
              onPress={handleContinue}
              disabled={phone.length < 10 || loading}
              style={[styles.continueBtn, phone.length === 10 && styles.continueBtnActive]}
            >
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.continueBtnText}>Continue →</Text>
              }
            </TouchableOpacity>

            <Text style={styles.termsText}>
              By continuing you agree to our{' '}
              <Text style={styles.termsLink}>Terms of Service</Text>
              {' '}&{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    );
  }

  // Landing
  return (
    <View style={styles.landingContainer}>
      <LinearGradient colors={['#2D3561', '#3D4575']} style={styles.landingHeader}>
        <LinearGradient colors={['#FF6B6B', '#FF5252']} style={styles.landingLogo}>
          <MaterialCommunityIcons name="lightning-bolt" size={40} color="#fff" />
        </LinearGradient>
        <Text style={styles.landingTitle}>SRV Electricals</Text>
        <Text style={styles.landingSubtitle}>Your Smart Rewards Platform</Text>

        <View style={styles.stepsRow}>
          {[
            { icon: 'checkmark', label: 'Buy', sub: 'SRV product' },
            { icon: 'qr-code', label: 'Scan', sub: 'QR on box' },
            { icon: 'gift', label: 'Win', sub: 'Rewards' },
          ].map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <Text style={styles.stepArrow}>›</Text>}
              <View style={styles.stepCard}>
                <View style={styles.stepIconBox}>
                  <Ionicons name={s.icon as any} size={16} color="#fff" />
                </View>
                <Text style={styles.stepLabel}>{s.label}</Text>
                <Text style={styles.stepSub}>{s.sub}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>
      </LinearGradient>

      <View style={styles.landingBody}>
        <Text style={styles.landingBodyTitle}>Buy. Scan. Get rewarded.</Text>
        <Text style={styles.landingBodyDesc}>
          Every SRV product has a hidden QR code. Scan it to earn points and unlock cashback, gifts & vouchers.
        </Text>
        <View style={styles.landingBtns}>
          <TouchableOpacity onPress={() => setStep('login')} style={styles.getStartedBtn}>
            <Text style={styles.getStartedBtnText}>Get Started →</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStep('login')} style={styles.signInBtn}>
            <Text style={styles.signInBtnText}>Already have an account? Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loginContainer: { flex: 1 },
  loginScroll: { padding: 24, paddingTop: 70, paddingBottom: 40 },
  backBtn: {
    position: 'absolute', top: 22, left: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12, width: 40, height: 40,
    alignItems: 'center', justifyContent: 'center', zIndex: 10,
  },
  backBtnText: { color: 'rgba(255,255,255,0.8)', fontSize: 19 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 32 },
  logoBox: {
    width: 54, height: 54, borderRadius: 17,
    alignItems: 'center', justifyContent: 'center',
  },
  logoTitle: { color: '#fff', fontWeight: '900', fontSize: 22, letterSpacing: 3 },
  logoSub: { color: 'rgba(255,255,255,0.38)', fontSize: 10, letterSpacing: 2 },
  loginHeading: { color: '#fff', fontSize: 27, fontWeight: '800', marginBottom: 7 },
  loginSubheading: { color: 'rgba(255,255,255,0.42)', fontSize: 13.5, marginBottom: 28 },
  loginLabel: {
    color: 'rgba(255,255,255,0.35)', fontSize: 10.5, fontWeight: '700',
    letterSpacing: 1.8, marginBottom: 10,
  },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  toggleBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 14,
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.04)',
    alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8,
  },
  toggleBtnActive: {
    borderColor: '#FF6B6B',
    backgroundColor: '#FF6B6B',
  },
  toggleEmoji: { fontSize: 18 },
  toggleLabel: { color: 'rgba(255,255,255,0.42)', fontWeight: '700', fontSize: 13.5 },
  toggleLabelActive: { color: '#fff' },
  roleBadge: {
    padding: 12, borderRadius: 12, marginBottom: 22,
    borderWidth: 1,
  },
  roleBadgeElec: { backgroundColor: 'rgba(255,107,107,0.1)', borderColor: 'rgba(255,107,107,0.22)' },
  roleBadgeDealer: { backgroundColor: 'rgba(59,130,246,0.1)', borderColor: 'rgba(59,130,246,0.22)' },
  roleBadgeText: { fontSize: 12.5, lineHeight: 20 },
  roleBadgeTextElec: { color: 'rgba(255,185,185,0.9)' },
  roleBadgeTextDealer: { color: 'rgba(147,197,253,0.9)' },
  phoneRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14, paddingHorizontal: 16, marginBottom: 8,
  },
  phoneRowActive: { borderColor: '#FF6B6B' },
  flagCode: { color: 'rgba(255,255,255,0.72)', fontSize: 14, fontWeight: '600', paddingVertical: 14 },
  divider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.15)', marginHorizontal: 8 },
  phoneInput: { flex: 1, color: '#fff', fontSize: 15.5, paddingVertical: 14, letterSpacing: 1.5 },
  checkMark: { color: '#4ade80', fontSize: 19, fontWeight: '700' },
  otpHint: { color: 'rgba(255,255,255,0.25)', fontSize: 11.5, marginBottom: 10, marginLeft: 4 },
  continueBtn: {
    width: '100%', paddingVertical: 16, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.07)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 18, marginTop: 10,
  },
  continueBtnActive: {
    backgroundColor: '#FF6B6B',
    shadowColor: '#FF6B6B', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.42, shadowRadius: 20,
    elevation: 12,
  },
  continueBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  termsText: { textAlign: 'center', color: 'rgba(255,255,255,0.22)', fontSize: 11.5, lineHeight: 20 },
  termsLink: { color: 'rgba(255,107,107,0.75)' },

  // Landing
  landingContainer: { flex: 1, backgroundColor: Colors.background },
  landingHeader: { padding: 20, paddingTop: 60, alignItems: 'center', gap: 12 },
  landingLogo: {
    width: 80, height: 80, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#FF6B6B', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 16,
    elevation: 12,
  },
  landingTitle: { color: '#fff', fontWeight: '700', fontSize: 18, letterSpacing: 1 },
  landingSubtitle: { color: 'rgba(255,255,255,0.5)', fontSize: 12, letterSpacing: 1 },
  stepsRow: { flexDirection: 'row', alignItems: 'center', width: '100%', marginTop: 8 },
  stepArrow: { color: 'rgba(255,255,255,0.25)', fontSize: 18 },
  stepCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12, padding: 12, alignItems: 'center', gap: 6,
  },
  stepIconBox: {
    width: 32, height: 32, backgroundColor: Colors.primary,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  stepLabel: { color: '#fff', fontSize: 10, fontWeight: '600' },
  stepSub: { color: 'rgba(255,255,255,0.4)', fontSize: 9 },

  landingBody: { flex: 1, padding: 16, paddingTop: 20 },
  landingBodyTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 18, marginBottom: 8 },
  landingBodyDesc: { color: Colors.textLight, fontSize: 12, lineHeight: 20, marginBottom: 24 },
  landingBtns: { gap: 12, marginTop: 'auto' },
  getStartedBtn: {
    backgroundColor: Colors.primary, paddingVertical: 14, borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12,
    elevation: 8,
  },
  getStartedBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  signInBtn: {
    borderWidth: 2, borderColor: '#E0DFEF',
    paddingVertical: 12, borderRadius: 12, alignItems: 'center',
  },
  signInBtnText: { color: Colors.textDark, fontWeight: '600', fontSize: 14 },
});
