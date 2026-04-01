import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../types';
import { Colors, Radius } from '../styles/theme';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export function ScanScreen({ onNavigate }: Props) {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(true);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanned(true);
      setScanning(false);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('home')} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={Colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan QR Code</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={styles.hint}>
          Point camera at the QR sticker{'\n'}on any SRV product box
        </Text>

        {/* Viewfinder */}
        <View style={styles.viewfinder}>
          <View style={styles.qrMock}>
            <View style={styles.qrGrid}>
              {[1,1,0,1,0,1, 1,0,1,1,1,0, 0,1,0,1,0,1, 1,1,1,0,1,1, 0,1,0,1,0,0, 1,0,1,1,1,1].map((cell, i) => (
                <View key={i} style={[styles.qrCell, { backgroundColor: cell ? '#2D3561' : 'rgba(45,53,97,0.05)' }]} />
              ))}
            </View>
          </View>

          {/* Corner brackets */}
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />

          {/* Success overlay */}
          {scanned && (
            <View style={styles.successOverlay}>
              <Ionicons name="checkmark-circle" size={64} color={Colors.success} />
            </View>
          )}
        </View>

        {/* Success message */}
        {scanned && (
          <View style={styles.successMsg}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.successTitle}>SRV MCB 32A detected!</Text>
              <Text style={styles.successSub}>You earned +80 reward points</Text>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        {scanned ? (
          <>
            <TouchableOpacity onPress={() => onNavigate('home')} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Claim Points & Continue</Text>
            </TouchableOpacity>
            <Text style={styles.orText}>— or scan another product —</Text>
          </>
        ) : (
          <TouchableOpacity
            onPress={handleScan}
            style={[styles.primaryBtn, scanning && styles.primaryBtnDisabled]}
            disabled={scanning}
          >
            <Text style={styles.primaryBtnText}>{scanning ? 'Scanning...' : 'Start Scanning'}</Text>
          </TouchableOpacity>
        )}

        {/* Extra options */}
        <View style={styles.extraRow}>
          <TouchableOpacity style={styles.extraBtn}>
            <Ionicons name="flashlight-outline" size={16} color={Colors.textDark} />
            <Text style={styles.extraBtnText}>Flashlight</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.extraBtn}>
            <Ionicons name="image-outline" size={16} color={Colors.textDark} />
            <Text style={styles.extraBtnText}>Gallery</Text>
          </TouchableOpacity>
        </View>

        {/* How to scan */}
        <View style={styles.howCard}>
          <Text style={styles.howTitle}>How to Scan</Text>
          {[
            'Look for the QR code sticker on your SRV product box',
            'Position the QR code within the scanning frame',
            'Earn instant points and redeem exciting rewards!',
          ].map((t, i) => (
            <View key={i} style={styles.howStep}>
              <View style={styles.howNum}>
                <Text style={styles.howNumText}>{i + 1}</Text>
              </View>
              <Text style={styles.howText}>{t}</Text>
            </View>
          ))}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  backBtn: {
    width: 36, height: 36, backgroundColor: '#F5F5FB',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { flex: 1, textAlign: 'center', color: Colors.textDark, fontWeight: '700', fontSize: 16 },
  body: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 24 },
  hint: { color: Colors.textMuted, fontSize: 12, textAlign: 'center', lineHeight: 20, marginBottom: 24 },

  viewfinder: {
    width: 224, height: 224, marginBottom: 20,
    borderRadius: 24, backgroundColor: '#F0EFFF',
    alignItems: 'center', justifyContent: 'center',
    overflow: 'visible',
  },
  qrMock: { alignItems: 'center', justifyContent: 'center' },
  qrGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 112, gap: 3 },
  qrCell: { width: 14, height: 14, borderRadius: 2 },

  corner: {
    position: 'absolute', width: 28, height: 28,
    borderColor: Colors.primary, borderWidth: 4,
  },
  cornerTL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 16 },
  cornerTR: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 16 },
  cornerBL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 16 },
  cornerBR: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 16 },

  successOverlay: {
    position: 'absolute', inset: 0, borderRadius: 24,
    backgroundColor: 'rgba(6,214,160,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },

  successMsg: {
    width: '100%', backgroundColor: Colors.successLight,
    borderWidth: 2, borderColor: Colors.success,
    borderRadius: 16, padding: 16, flexDirection: 'row',
    alignItems: 'center', gap: 12, marginBottom: 16,
  },
  successIcon: {
    width: 40, height: 40, backgroundColor: Colors.success,
    borderRadius: 20, alignItems: 'center', justifyContent: 'center',
  },
  successTitle: { color: '#047857', fontSize: 14, fontWeight: '700' },
  successSub: { color: '#555', fontSize: 12, marginTop: 2 },

  primaryBtn: {
    width: '100%', backgroundColor: Colors.primary,
    paddingVertical: 14, borderRadius: 12,
    alignItems: 'center', marginBottom: 12,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12,
    elevation: 8,
  },
  primaryBtnDisabled: { opacity: 0.7 },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  orText: { color: '#C0C0D0', fontSize: 12, marginBottom: 12 },

  extraRow: { flexDirection: 'row', gap: 12, width: '100%', marginBottom: 24 },
  extraBtn: {
    flex: 1, backgroundColor: '#F5F5FB', borderRadius: 12,
    paddingVertical: 12, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8,
  },
  extraBtnText: { color: Colors.textDark, fontSize: 12, fontWeight: '600' },

  howCard: {
    width: '100%', backgroundColor: '#fff',
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 16, padding: 16,
  },
  howTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 14, marginBottom: 12 },
  howStep: { flexDirection: 'row', gap: 12, marginBottom: 10, alignItems: 'flex-start' },
  howNum: {
    width: 24, height: 24, backgroundColor: Colors.primary,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  howNumText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  howText: { color: Colors.textLight, fontSize: 12, flex: 1, lineHeight: 18 },
});
