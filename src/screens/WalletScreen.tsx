import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../types';
import { Colors } from '../styles/theme';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export function WalletScreen({ onNavigate }: Props) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('home')} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={Colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet History</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Stats Cards */}
        <View style={styles.statsRow}>
          {[
            { label: 'Redeem Product', value: '0' },
            { label: 'Lifetime Redeem', value: '0' },
          ].map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Points Card */}
        <View style={styles.pointsCard}>
          <Text style={styles.pointsValue}>0 Points</Text>
          <Text style={styles.pointsLabel}>Redeemable Points</Text>

          {/* Action Buttons */}
          <View style={styles.actionsRow}>
            {[
              { icon: 'bag-handle-outline', color: '#6366F1', bg: '#F0EFFF', hoverBg: '#E5E4FF', label: 'Buy Schemes' },
              { icon: 'business-outline', color: Colors.warning, bg: '#FFF8E1', hoverBg: '#FFF3CD', label: 'Bank Transfer' },
              { icon: 'swap-vertical-outline', color: Colors.success, bg: Colors.successLight, hoverBg: '#CCFBEF', label: 'Transfer Point' },
            ].map((btn, i) => (
              <TouchableOpacity key={i} style={[styles.actionBtn, { backgroundColor: btn.bg }]}>
                <View style={styles.actionIconBox}>
                  <Ionicons name={btn.icon as any} size={24} color={btn.color} />
                </View>
                <Text style={styles.actionLabel}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date Filter */}
        <View style={styles.dateCard}>
          <View style={styles.dateLeft}>
            <Ionicons name="calendar-outline" size={20} color={Colors.textMuted} />
            <View style={styles.dateRange}>
              <Text style={styles.dateText}>01 Mar 2026</Text>
              <Text style={styles.dateSep}>|</Text>
              <Text style={styles.dateText}>31 Mar 2026</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.dateOkBtn}>
            <Ionicons name="checkmark-circle" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Empty State */}
        <View style={styles.emptySection}>
          <Text style={styles.emptySectionTitle}>Redeem Point History</Text>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyTitle}>NO DATA</Text>
            <Text style={styles.emptyDesc}>No redemption history found for the selected period</Text>
          </View>
        </View>

        {/* Info Banner */}
        <LinearGradient colors={['#06D6A0', '#04B887']} style={styles.infoBanner}>
          <Text style={styles.infoEmoji}>💰</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>Start Earning Points!</Text>
            <Text style={styles.infoDesc}>Scan SRV products to earn points. Redeem them for cashback, vouchers, and exciting rewards.</Text>
          </View>
        </LinearGradient>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  backBtn: {
    width: 36, height: 36, backgroundColor: '#F5F5FB',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { flex: 1, textAlign: 'center', color: Colors.textDark, fontWeight: '700', fontSize: 18 },

  body: { flex: 1, padding: 12 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderWidth: 2, borderColor: Colors.border,
    borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6,
    elevation: 2,
  },
  statLabel: { color: Colors.primary, fontSize: 12, fontWeight: '700', marginBottom: 4 },
  statValue: { color: Colors.textDark, fontWeight: '700', fontSize: 30 },

  pointsCard: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: Colors.border,
    borderRadius: 16, padding: 16, marginBottom: 12,
  },
  pointsValue: { color: Colors.textDark, fontWeight: '700', fontSize: 24, marginBottom: 2 },
  pointsLabel: { color: Colors.primary, fontSize: 12, fontWeight: '700', marginBottom: 16 },
  actionsRow: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, borderRadius: 16, padding: 12, alignItems: 'center', gap: 8 },
  actionIconBox: {
    width: 48, height: 48, backgroundColor: '#fff', borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4,
    elevation: 2,
  },
  actionLabel: { color: Colors.textDark, fontSize: 11, fontWeight: '700', textAlign: 'center' },

  dateCard: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: Colors.border,
    borderRadius: 16, padding: 14, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  dateLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dateRange: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateText: { color: Colors.textDark, fontSize: 13, fontWeight: '600' },
  dateSep: { color: Colors.textMuted },
  dateOkBtn: {
    width: 40, height: 40, backgroundColor: Colors.primary, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },

  emptySection: { marginBottom: 12 },
  emptySectionTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 15, marginBottom: 12 },
  emptyCard: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: Colors.border,
    borderRadius: 16, padding: 32, alignItems: 'center',
  },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { color: Colors.primary, fontWeight: '700', fontSize: 18, marginBottom: 8 },
  emptyDesc: { color: Colors.textMuted, fontSize: 13, textAlign: 'center' },

  infoBanner: {
    borderRadius: 16, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start',
    shadowColor: Colors.success, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10,
    elevation: 6,
  },
  infoEmoji: { fontSize: 30 },
  infoTitle: { color: '#fff', fontWeight: '700', fontSize: 13, marginBottom: 4 },
  infoDesc: { color: 'rgba(255,255,255,0.9)', fontSize: 12, lineHeight: 18 },
});
