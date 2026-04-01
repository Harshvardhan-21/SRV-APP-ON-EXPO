import React, { useState } from 'react';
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

const rewards = [
  { iconName: 'wallet-outline', iconColor: Colors.primary, name: '₹100 Cashback', description: 'Direct UPI / bank transfer', points: 500, progress: 85, bg: '#FFF0F0' },
  { iconName: 'gift-outline', iconColor: Colors.success, name: 'Amazon Voucher', description: '₹200 gift card code', points: 1000, progress: 42, bg: '#E6FDF5' },
  { iconName: 'star-outline', iconColor: Colors.blue, name: 'SRV Product Bundle', description: 'Free kit worth ₹500', points: 2000, progress: 60, bg: '#EFF4FF' },
  { iconName: 'card-outline', iconColor: Colors.warning, name: 'Paytm Voucher', description: '₹150 wallet credit', points: 750, progress: 70, bg: '#FFF8E1' },
  { iconName: 'flash-outline', iconColor: Colors.primary, name: 'Premium Toolkit', description: 'Professional electrician kit', points: 3000, progress: 35, bg: '#FFF0F0' },
  { iconName: 'gift-outline', iconColor: Colors.success, name: 'Flipkart Voucher', description: '₹300 shopping voucher', points: 1500, progress: 50, bg: '#E6FDF5' },
];

const barColors = [Colors.primary, Colors.success, Colors.blue];

export function RewardsScreen({ onNavigate }: Props) {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Rewards Store</Text>
          <View style={styles.pointsBadge}>
            <Ionicons name="star" size={14} color={Colors.success} />
            <Text style={styles.pointsBadgeText}>4,250 pts</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {['all', 'cashback', 'gifts', 'more'].map((tab, i) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tab}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
              <View style={[styles.tabUnderline, activeTab === tab && styles.tabUnderlineActive]} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Rewards List */}
        {rewards.map((reward, idx) => (
          <View key={idx} style={styles.rewardCard}>
            <View style={[styles.rewardIconSide, { backgroundColor: reward.bg }]}>
              <Ionicons name={reward.iconName as any} size={28} color={reward.iconColor} />
            </View>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardName}>{reward.name}</Text>
              <Text style={styles.rewardDesc}>{reward.description}</Text>
              <View style={styles.rewardBottom}>
                <Text style={styles.rewardPoints}>{reward.points} pts</Text>
                <TouchableOpacity style={styles.redeemBtn}>
                  <Text style={styles.redeemBtnText}>Redeem</Text>
                </TouchableOpacity>
              </View>
              {/* Progress */}
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, {
                  width: `${reward.progress}%` as any,
                  backgroundColor: barColors[idx % 3],
                }]} />
              </View>
              <Text style={styles.progressHint}>{reward.progress}% to unlock</Text>
            </View>
          </View>
        ))}

        {/* Mega Rewards Banner */}
        <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={styles.megaBanner}>
          <View style={styles.megaBannerContent}>
            <View style={{ flex: 1 }}>
              <Text style={styles.megaTitle}>Mega Rewards Event! 🎉</Text>
              <Text style={styles.megaDesc}>Earn 2x points on all scans this week. Limited time offer!</Text>
              <TouchableOpacity style={styles.learnMoreBtn}>
                <Text style={styles.learnMoreText}>Learn More</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.megaEmoji}>🎁</Text>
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
    backgroundColor: '#fff',
    paddingHorizontal: 16, paddingTop: 56, paddingBottom: 0,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 16 },
  pointsBadge: {
    backgroundColor: Colors.successLight, borderWidth: 2, borderColor: Colors.success,
    borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5,
    flexDirection: 'row', alignItems: 'center', gap: 6,
  },
  pointsBadgeText: { color: '#047857', fontSize: 12, fontWeight: '700' },
  tabsRow: { flexDirection: 'row', gap: 4, paddingBottom: 0 },
  tab: { paddingHorizontal: 12, paddingVertical: 10 },
  tabText: { color: Colors.textMuted, fontSize: 12, fontWeight: '600' },
  tabTextActive: { color: Colors.primary },
  tabUnderline: { height: 2, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 4, width: 0 },
  tabUnderlineActive: { width: '100%' },

  body: { flex: 1, padding: 12 },
  rewardCard: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border,
    borderRadius: 16, flexDirection: 'row', overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6,
    elevation: 2,
  },
  rewardIconSide: { width: 80, alignItems: 'center', justifyContent: 'center' },
  rewardInfo: { flex: 1, padding: 12 },
  rewardName: { color: Colors.textDark, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  rewardDesc: { color: Colors.textMuted, fontSize: 11, marginBottom: 8 },
  rewardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rewardPoints: { color: Colors.textDark, fontSize: 13, fontWeight: '700' },
  redeemBtn: {
    backgroundColor: Colors.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6,
  },
  redeemBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  progressBg: { height: 6, backgroundColor: '#F0F0F8', borderRadius: 3, overflow: 'hidden', marginTop: 10 },
  progressFill: { height: '100%', borderRadius: 3 },
  progressHint: { color: '#C0C0D0', fontSize: 10, marginTop: 4 },

  megaBanner: {
    borderRadius: 16, padding: 20, marginBottom: 4,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12,
    elevation: 8,
  },
  megaBannerContent: { flexDirection: 'row', alignItems: 'flex-start', gap: 16 },
  megaTitle: { color: '#fff', fontWeight: '700', fontSize: 15, marginBottom: 6 },
  megaDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 12, lineHeight: 18, marginBottom: 12 },
  learnMoreBtn: {
    backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start',
  },
  learnMoreText: { color: Colors.primary, fontSize: 12, fontWeight: '700' },
  megaEmoji: { fontSize: 48 },
});
