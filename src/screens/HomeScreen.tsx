import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Image, Linking, Dimensions, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../types';
import { Colors, Radius } from '../styles/theme';

const { width } = Dimensions.get('window');
const cardW = (width - 48) / 2;

interface Props {
  onNavigate: (screen: Screen) => void;
}

const BANNER_SLIDES = [
  { tag: '🆕 New Arrival', emoji: '⚡', title: 'AUTOMATIC', sub: 'CHANGE OVER SWITCH', colors: ['#1a1a2e', '#16213e', '#0f3460'] as const },
  { tag: '🔥 Best Seller', emoji: '🔌', title: 'MODULAR', sub: 'SWITCH PLATES', colors: ['#0d0d1a', '#1a1a2e', '#1a0010'] as const },
  { tag: '💎 Premium', emoji: '📦', title: 'JUNCTION', sub: 'BOX SERIES', colors: ['#1a0005', '#2d0000', '#2d0010'] as const },
  { tag: '⭐ Popular', emoji: '💨', title: 'FAN BOX', sub: 'CONCEALED RANGE', colors: ['#001a05', '#0a2a0a', '#0a2a05'] as const },
];

const products = [
  { name: 'Fan Box 3" Range', description: 'F8/FC/FDB 18/40 PC', img: 'https://srvelectricals.com/cdn/shop/files/F8_3_18-40.png?v=1757426631&width=240', price: '₹89', points: 10 },
  { name: 'Concealed Box 3"', description: 'CRD PL 3" Precision', img: 'https://srvelectricals.com/cdn/shop/files/CRD_PL_3.png?v=1757426566&width=240', price: '₹120', points: 15 },
  { name: 'Module Box Platinum', description: 'Platinum Range', img: 'https://srvelectricals.com/cdn/shop/files/3x3_679e5d30-ecf2-446e-9452-354bbf4c4a26.png?v=1757426377&width=240', price: '₹245', points: 25 },
  { name: 'Kitchen Fan Royal', description: 'Premium Ventilation', img: 'https://srvelectricals.com/cdn/shop/files/Kitchen-Fan-Royal.png?v=1741846906&width=240', price: '₹599', points: 45 },
];

const quickActions = [
  { screen: 'scan' as Screen, icon: 'qr-code-outline', iconColor: Colors.primary, bg: '#FFF0F0', title: 'Scan QR', sub: 'Earn points' },
  { screen: null, icon: 'chatbubble-ellipses-outline', iconColor: '#22c55e', bg: '#e6fdf0', title: 'WhatsApp', sub: 'Support', isWA: true },
  { screen: 'rewards' as Screen, icon: 'star-outline', iconColor: Colors.warning, bg: '#FFF8E1', title: 'Rewards', sub: '4 new' },
  { screen: 'profile' as Screen, icon: 'person-outline', iconColor: Colors.blue, bg: '#EFF4FF', title: 'Profile', sub: 'Level 3' },
];

export function HomeScreen({ onNavigate }: Props) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % BANNER_SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);

  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/918837684004?text=Hello%20SRV%20Electricals%2C%20I%20need%20support');
  };

  const current = BANNER_SLIDES[slide];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ── Header ── */}
      <LinearGradient colors={['#2D3561', '#3D4575']} style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greetingSmall}>Good morning,</Text>
            <Text style={styles.greetingName}>Harsh Vardhan 👋</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => onNavigate('wallet')} style={styles.headerBtn}>
              <Ionicons name="wallet-outline" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons name="notifications-outline" size={20} color="#fff" />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Points Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsLeft}>
            <Text style={styles.pointsLabel}>TOTAL POINTS</Text>
            <Text style={styles.pointsValue}>4,250</Text>
            <View style={styles.trendRow}>
              <Ionicons name="trending-up" size={14} color={Colors.success} />
              <Text style={styles.trendText}>+120 pts this week</Text>
            </View>
          </View>
          <View style={styles.pointsRight}>
            <View style={styles.goldBadge}>
              <View style={styles.goldDot} />
              <Text style={styles.goldText}>Gold</Text>
            </View>
            <Text style={styles.platinumHint}>750 pts → Platinum</Text>
          </View>
        </View>
        <View style={styles.progressMeta}>
          <Text style={styles.progressLabel}>Gold</Text>
          <Text style={styles.progressLabel}>Platinum at 5,000 pts</Text>
        </View>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: '85%' }]} />
        </View>
      </LinearGradient>

      <View style={styles.body}>
        {/* ── Banner ── */}
        <LinearGradient colors={current.colors} style={styles.banner}>
          <View style={styles.bannerContent}>
            <View style={styles.bannerTag}>
              <Text style={styles.bannerTagText}>{current.tag}</Text>
            </View>
            <Text style={styles.bannerEmoji}>{current.emoji}</Text>
            <View>
              <View style={styles.bannerBrand}>
                <Text style={styles.bannerBrandSRV}>SRV</Text>
                <Text style={styles.bannerBrandSub}>ELECTRICALS</Text>
              </View>
              <Text style={styles.bannerTitle}>{current.title}</Text>
              <Text style={styles.bannerSub}>{current.sub}</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://srvelectricals.com')}
            style={styles.shopBtn}
          >
            <Text style={styles.shopBtnText}>Shop Now →</Text>
          </TouchableOpacity>
          <View style={styles.dotsRow}>
            {BANNER_SLIDES.map((_, i) => (
              <TouchableOpacity key={i} onPress={() => setSlide(i)}>
                <View style={[styles.dot, i === slide && styles.dotActive]} />
              </TouchableOpacity>
            ))}
          </View>
        </LinearGradient>

        {/* ── Quick Actions ── */}
        <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>
        <View style={styles.quickGrid}>
          {quickActions.map((item, i) => (
            <TouchableOpacity
              key={i}
              onPress={item.isWA ? handleWhatsApp : () => item.screen && onNavigate(item.screen)}
              style={styles.quickCard}
              activeOpacity={0.75}
            >
              <View style={styles.quickCardTop}>
                <View style={[styles.quickIconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon as any} size={22} color={item.iconColor} />
                </View>
                {item.isWA && (
                  <View style={styles.liveBadge}>
                    <Text style={styles.liveBadgeText}>LIVE</Text>
                  </View>
                )}
              </View>
              <Text style={styles.quickTitle}>{item.title}</Text>
              <Text style={styles.quickSub}>{item.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── WhatsApp Banner ── */}
        <TouchableOpacity onPress={handleWhatsApp} style={styles.waBanner} activeOpacity={0.85}>
          <View style={styles.waLeft}>
            <View style={styles.waIcon}>
              <Ionicons name="chatbubble-ellipses" size={22} color="#fff" />
            </View>
            <View>
              <Text style={styles.waTitle}>Got a Query?</Text>
              <Text style={styles.waSub}>Reach out to us on WhatsApp</Text>
            </View>
          </View>
          <View style={styles.waChatBtn}>
            <Text style={styles.waChatBtnText}>Chat Now</Text>
          </View>
        </TouchableOpacity>

        {/* ── Featured Products ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>FEATURED PRODUCTS</Text>
          <TouchableOpacity onPress={() => onNavigate('product')} style={styles.viewAllBtn}>
            <Text style={styles.viewAllText}>View All</Text>
            <Ionicons name="chevron-forward" size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.productsGrid}>
          {products.map((p, idx) => (
            <View key={idx} style={styles.productCard}>
              <View style={styles.productImgBox}>
                <Image source={{ uri: p.img }} style={styles.productImg} resizeMode="contain" />
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{p.name}</Text>
                <Text style={styles.productDesc} numberOfLines={1}>{p.description}</Text>
                <View style={styles.productBottom}>
                  <Text style={styles.productPrice}>{p.price}</Text>
                  <View style={styles.ptsTag}>
                    <Text style={styles.ptsTagText}>+{p.points} pts</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* ── Recent Activity ── */}
        <Text style={[styles.sectionLabel, { marginBottom: 10 }]}>RECENT ACTIVITY</Text>
        <View style={styles.activityCard}>
          {[
            { icon: 'qr-code-outline', iconColor: Colors.primary, bg: '#FFF0F0', label: 'SRV Switch 16A scanned', time: 'Today, 10:23 AM', amount: '+50', amtColor: Colors.success },
            { icon: 'time-outline', iconColor: Colors.success, bg: '#E6FDF5', label: 'Cashback redeemed', time: 'Yesterday', amount: '−200', amtColor: Colors.primary },
            { icon: 'star-outline', iconColor: Colors.warning, bg: '#FFF8E1', label: 'Referral bonus earned', time: '2 days ago', amount: '+100', amtColor: Colors.success },
          ].map((item, i) => (
            <View key={i} style={[styles.activityRow, i < 2 && styles.activityRowBorder]}>
              <View style={[styles.activityIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={16} color={item.iconColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityLabel}>{item.label}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
              <Text style={[styles.activityAmt, { color: item.amtColor }]}>{item.amount}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  // Header
  header: { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  greetingSmall: { color: 'rgba(255,255,255,0.55)', fontSize: 12 },
  greetingName: { color: '#fff', fontWeight: '700', fontSize: 18 },
  headerActions: { flexDirection: 'row', gap: 8 },
  headerBtn: { width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  notifDot: { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },

  // Points card
  pointsCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 6 },
  pointsLeft: {},
  pointsLabel: { color: Colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginBottom: 4 },
  pointsValue: { color: Colors.textDark, fontWeight: '700', fontSize: 34 },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  trendText: { color: Colors.success, fontSize: 12, fontWeight: '600' },
  pointsRight: { alignItems: 'flex-end', gap: 8, justifyContent: 'center' },
  goldBadge: { backgroundColor: '#FFF8E1', borderWidth: 2, borderColor: Colors.gold, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 6 },
  goldDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.gold },
  goldText: { color: '#B8860B', fontSize: 12, fontWeight: '700' },
  platinumHint: { color: '#D0D0E0', fontSize: 9, fontWeight: '600' },
  progressMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, marginBottom: 4 },
  progressLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 9, fontWeight: '600' },
  progressBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3, backgroundColor: Colors.gold },

  body: { paddingHorizontal: 14, paddingTop: 16 },

  // Banner
  banner: { borderRadius: 20, padding: 22, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.22, shadowRadius: 16, elevation: 10 },
  bannerContent: { gap: 6, marginBottom: 14 },
  bannerTag: { backgroundColor: 'rgba(255,107,107,0.22)', borderWidth: 1, borderColor: 'rgba(255,107,107,0.35)', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 3, alignSelf: 'flex-start' },
  bannerTagText: { color: '#ff9090', fontSize: 10.5, fontWeight: '700', letterSpacing: 0.5 },
  bannerEmoji: { fontSize: 36 },
  bannerBrand: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 3 },
  bannerBrandSRV: { color: Colors.primary, fontWeight: '900', fontSize: 11, letterSpacing: 2 },
  bannerBrandSub: { color: 'rgba(255,255,255,0.3)', fontSize: 9, letterSpacing: 1.5 },
  bannerTitle: { color: '#fff', fontWeight: '900', fontSize: 26, letterSpacing: 1, lineHeight: 30 },
  bannerSub: { color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: 2.5, marginTop: 3 },
  shopBtn: { backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8, alignSelf: 'flex-start' },
  shopBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 14 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.35)' },
  dotActive: { width: 22, backgroundColor: Colors.primary },

  // Section labels
  sectionLabel: { color: Colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1.5, marginBottom: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  viewAllText: { color: Colors.primary, fontSize: 12, fontWeight: '600' },

  // Quick actions — 2x2 full width grid
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 18 },
  quickCard: {
    width: cardW,
    backgroundColor: '#fff',
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 18, padding: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  quickCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  quickIconBox: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  liveBadge: { backgroundColor: '#22c55e', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  liveBadgeText: { color: '#fff', fontSize: 8, fontWeight: '700' },
  quickTitle: { color: Colors.textDark, fontSize: 15, fontWeight: '700' },
  quickSub: { color: Colors.textMuted, fontSize: 12, marginTop: 3 },

  // WhatsApp banner
  waBanner: { backgroundColor: '#e6fff2', borderWidth: 1, borderColor: '#bbf7d0', borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  waLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  waIcon: { width: 46, height: 46, backgroundColor: '#22c55e', borderRadius: 14, alignItems: 'center', justifyContent: 'center', shadowColor: '#22c55e', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 6 },
  waTitle: { fontSize: 14, fontWeight: '800', color: '#15803d' },
  waSub: { fontSize: 11.5, color: '#16a34a', marginTop: 2 },
  waChatBtn: { backgroundColor: '#22c55e', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 9, shadowColor: '#22c55e', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.38, shadowRadius: 8, elevation: 6 },
  waChatBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },

  // Products — 2x2 grid
  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 22 },
  productCard: { width: cardW, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, borderRadius: 18, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  productImgBox: { height: 110, backgroundColor: '#f8f8ff', alignItems: 'center', justifyContent: 'center' },
  productImg: { width: 88, height: 88 },
  productInfo: { padding: 11 },
  productName: { color: Colors.textDark, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  productDesc: { color: Colors.textMuted, fontSize: 11, marginBottom: 9 },
  productBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { color: Colors.textDark, fontWeight: '700', fontSize: 15 },
  ptsTag: { backgroundColor: Colors.successLight, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  ptsTagText: { color: Colors.success, fontSize: 11, fontWeight: '700' },

  // Activity
  activityCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, borderRadius: 16, overflow: 'hidden', marginBottom: 8 },
  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13 },
  activityRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5FB' },
  activityIcon: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  activityLabel: { color: '#3D3D5C', fontSize: 12.5 },
  activityTime: { color: '#C0C0D0', fontSize: 10.5, marginTop: 2 },
  activityAmt: { fontSize: 15, fontWeight: '700' },
});