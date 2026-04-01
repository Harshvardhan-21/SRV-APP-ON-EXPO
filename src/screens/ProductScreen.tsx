import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  TextInput, Image, Animated, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../types';
import { Colors } from '../styles/theme';

const { width } = Dimensions.get('window');
const cardW = (width - 44) / 2;

interface Props {
  onNavigate: (screen: Screen) => void;
}

const categories = [
  { id: 'fanbox',       label: 'Fan Box',       emoji: '🔌', colors: ['#f97316','#f59e0b'] as const, cardBg: '#FFF7ED', accentColor: '#f97316' },
  { id: 'concealedbox', label: 'Concealed Box',  emoji: '📦', colors: ['#60a5fa','#6366f1'] as const, cardBg: '#EFF6FF', accentColor: '#6366f1' },
  { id: 'modularbox',   label: 'Modular Box',    emoji: '🗃️', colors: ['#a78bfa','#7c3aed'] as const, cardBg: '#F5F3FF', accentColor: '#7c3aed' },
  { id: 'appliances',   label: 'Appliances',     emoji: '⚡', colors: ['#f87171','#ef4444'] as const, cardBg: '#FFF1F2', accentColor: '#ef4444' },
  { id: 'junctionbox',  label: 'Junction Box',   emoji: '🔧', colors: ['#34d399','#059669'] as const, cardBg: '#ECFDF5', accentColor: '#059669' },
  { id: 'accessories',  label: 'Accessories',    emoji: '🔩', colors: ['#fbbf24','#f97316'] as const, cardBg: '#FFFBEB', accentColor: '#f97316' },
];

const badgeColors: Record<string, { bg: string; color: string }> = {
  'Popular':    { bg: Colors.primary,  color: '#fff' },
  'Best Seller':{ bg: Colors.warning,  color: '#fff' },
  'New':        { bg: Colors.success,  color: '#fff' },
  'Premium':    { bg: '#7C3AED',       color: '#fff' },
  'Hot':        { bg: '#EF4444',       color: '#fff' },
};

const products = [
  { id: 1,  name: 'FAN BOX 3" RANGE',    sub: 'F8/FC/FDB — 18/40, 22/28 PC',       category: 'fanbox',       img: 'https://srvelectricals.com/cdn/shop/files/F8_3_18-40.png?v=1757426631&width=240',                                                            points: 10, badge: 'Popular' },
  { id: 2,  name: 'FAN BOX 4" RANGE',    sub: 'FC 4" — 17/30, 20/40 PC',           category: 'fanbox',       img: 'https://srvelectricals.com/cdn/shop/files/FC_4_17-30.png?v=1757426626&width=240',                                                           points: 12, badge: null },
  { id: 3,  name: 'FAN BOX 2.5" RANGE',  sub: 'FC 2.5" — 20/50 PC',               category: 'fanbox',       img: 'https://srvelectricals.com/cdn/shop/files/FC_2.5_20-50.png?v=1757426609&width=240',                                                         points: 8,  badge: null },
  { id: 4,  name: 'CONCEALED BOX 3"',    sub: 'CRD PL 3" — Precision engineered',  category: 'concealedbox', img: 'https://srvelectricals.com/cdn/shop/files/CRD_PL_3.png?v=1757426566&width=240',                                                             points: 15, badge: 'Best Seller' },
  { id: 5,  name: 'CONCEALED BOX 4.5"',  sub: 'CC PL 4.5" — 24/60 PC',            category: 'concealedbox', img: 'https://srvelectricals.com/cdn/shop/files/CC_PL_4.5_24-60.png?v=1757426598&width=240',                                                      points: 18, badge: null },
  { id: 6,  name: 'CONCEALED BOX 4"',    sub: 'CC PL 4" — 12/60 PC',              category: 'concealedbox', img: 'https://srvelectricals.com/cdn/shop/files/CC_PL_4_12-60_ea42ec15-5e02-42db-af42-35c479b579f2.png?v=1757426586&width=240',                   points: 16, badge: null },
  { id: 7,  name: 'CONCEALED BOX 2.5"',  sub: 'CC PL 2.5" — 10/60 PC',            category: 'concealedbox', img: 'https://srvelectricals.com/cdn/shop/files/CC_PL_2.5_10-60.png?v=1757426554&width=240',                                                      points: 10, badge: null },
  { id: 8,  name: 'MODULE BOX DRAW GP',  sub: 'GP Range — Heavy duty',             category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3_2a9180ab-d4c3-44f8-a771-bb558ea8a40e.png?v=1757426645&width=240',                             points: 20, badge: 'New' },
  { id: 9,  name: 'MODULE BOX DRAWN',    sub: 'Deep drawn — Industrial grade',     category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3_021c11f8-0018-42c5-b784-66aee90b7469.png?v=1757426338&width=240',                             points: 20, badge: null },
  { id: 10, name: 'MODULE BOX PLATINUM', sub: 'Platinum Range — Premium',          category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3_679e5d30-ecf2-446e-9452-354bbf4c4a26.png?v=1757426377&width=240',                             points: 25, badge: 'Premium' },
  { id: 11, name: 'MODULE BOX SUPER',    sub: 'Super Range — Versatile',           category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3.png?v=1757426357&width=240',                                                                   points: 22, badge: null },
  { id: 12, name: 'MODULE BOX ECO BR',   sub: 'Eco BR Range — Budget friendly',    category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3_BR.png?v=1756461409&width=240',                                                                points: 15, badge: null },
  { id: 13, name: 'MODULE BOX ECO MS',   sub: 'Eco MS Range — Mild steel',         category: 'modularbox',   img: 'https://srvelectricals.com/cdn/shop/files/3x3_MS.png?v=1756461391&width=240',                                                                points: 15, badge: null },
  { id: 14, name: 'HEAT BLOWER O2',      sub: 'Home heater blower — O2 series',   category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/Home-Heater-O2-Blower.png?v=1741846484&width=240',                                                 points: 50, badge: 'Hot' },
  { id: 15, name: 'VERTICAL HEATER',     sub: 'Room warming — Vertical series',   category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/Vertical-Heater.png?v=1741846510&width=240',                                                       points: 60, badge: null },
  { id: 16, name: 'ROOM WARMER Q2',      sub: 'Q2 model — Efficient heating',     category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/Room-Warmer-Q2.png?v=1741846461&width=240',                                                        points: 55, badge: null },
  { id: 17, name: 'KITCHEN FAN TURTLE',  sub: 'Ventilation — Turtle series',      category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/AP-Turtle-Fan.webp?v=1747938680&width=240',                                                        points: 40, badge: null },
  { id: 18, name: 'KITCHEN FAN ROYAL',   sub: 'Premium kitchen ventilation',      category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/Kitchen-Fan-Royal.png?v=1741846906&width=240',                                                     points: 45, badge: 'Popular' },
  { id: 19, name: 'AXIAL FAN',           sub: 'Industrial axial ventilation',     category: 'appliances',   img: 'https://srvelectricals.com/cdn/shop/files/Axial-Fan.png?v=1741846453&width=240',                                                             points: 35, badge: null },
  { id: 20, name: 'JUNCTION BOX CNG',    sub: 'CNG type — Multi-purpose',         category: 'junctionbox',  img: 'https://srvelectricals.com/cdn/shop/files/Junction_Box_CNG.png?v=1757426491&width=240',                                                      points: 12, badge: null },
  { id: 21, name: '2-PIN PLUG',          sub: 'Girish series — Premium quality',  category: 'accessories',  img: 'https://srvelectricals.com/cdn/shop/files/2-Pin-Girish.png?v=1756461334&width=240',                                                          points: 5,  badge: null },
  { id: 22, name: 'PUMP STARTER ABS',    sub: 'Domestic water pump starter',      category: 'accessories',  img: 'https://srvelectricals.com/cdn/shop/files/ABS-Pump-Starter.png?v=1741846666&width=240',                                                      points: 30, badge: null },
  { id: 23, name: 'DOOR BELL',           sub: 'Tring Trong — Melodious chime',    category: 'accessories',  img: 'https://srvelectricals.com/cdn/shop/files/Door_Bell_Tring_Trong.png?v=1757426728&width=240',                                                 points: 8,  badge: null },
  { id: 24, name: 'ENSHIELD BLOCK 32A',  sub: 'Block set — Safety rated',         category: 'accessories',  img: 'https://cdn.shopify.com/s/files/1/0651/4583/1466/files/Enshield-32A.png?v=1757426477',                                                       points: 20, badge: 'New' },
];

function ProductCard({ product, accentColor, cardBg, onScan, index }: {
  product: typeof products[0];
  accentColor: string;
  cardBg: string;
  onScan: () => void;
  index: number;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(anim, {
      toValue: 1,
      delay: index * 60,
      useNativeDriver: true,
      tension: 60,
      friction: 8,
    }).start();
  }, []);

  const badge = product.badge ? badgeColors[product.badge] : null;

  return (
    <Animated.View style={[
      styles.productCard,
      { borderColor: accentColor + '25' },
      { opacity: anim, transform: [{ scale: anim.interpolate({ inputRange: [0,1], outputRange: [0.88,1] }) }] },
    ]}>
      {/* Image area */}
      <View style={[styles.productImgBox, { backgroundColor: cardBg }]}>
        <Image source={{ uri: product.img }} style={styles.productImg} resizeMode="contain" />
        {/* Badge top-left */}
        {badge && (
          <View style={[styles.badge, { backgroundColor: badge.bg }]}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        )}
        {/* Pts top-right */}
        <View style={[styles.ptsTag, { backgroundColor: accentColor + '18' }]}>
          <Text style={[styles.ptsTagText, { color: accentColor }]}>+{product.points} pts</Text>
        </View>
      </View>

      {/* Info area */}
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.productSub} numberOfLines={1}>{product.sub}</Text>
        {/* Scan button full width */}
        <TouchableOpacity
          style={[styles.scanBtn, { backgroundColor: accentColor + '15', borderColor: accentColor + '40' }]}
          onPress={onScan}
          activeOpacity={0.7}
        >
          <Ionicons name="qr-code-outline" size={13} color={accentColor} />
          <Text style={[styles.scanBtnText, { color: accentColor }]}>Scan to Earn</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

export function ProductScreen({ onNavigate }: Props) {
  const [activeCategory, setActiveCategory] = useState('fanbox');
  const [search, setSearch] = useState('');

  const activeCat = categories.find(c => c.id === activeCategory)!;
  const filtered = products.filter(p =>
    p.category === activeCategory &&
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <View style={styles.container}>

      {/* ── Sticky Header — no shadow/border ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Products</Text>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={16} color={Colors.textMuted} />
          <TextInput
          
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#C0C0D0"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Category chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => { setActiveCategory(cat.id); setSearch(''); }}
              style={[styles.catChip, activeCategory === cat.id && { backgroundColor: cat.colors[0] }]}
            >
              <Text style={styles.catEmoji}>{cat.emoji}</Text>
              <Text style={[styles.catLabel, activeCategory === cat.id && styles.catLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── All scrollable content ── */}
      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>

        {/* Category Banner — scrolls with page */}
        <LinearGradient colors={activeCat.colors} style={styles.catBanner}>
          <View style={styles.bannerLeft}>
            <Text style={styles.catBannerEmoji}>{activeCat.emoji}</Text>
            <View>
              <Text style={styles.catBannerTitle}>{activeCat.label}</Text>
              <Text style={styles.catBannerCount}>{filtered.length} products • Scan to earn points</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.scanEarnBtn} onPress={() => onNavigate('scan')}>
            <Text style={styles.scanEarnText}>Scan &{'\n'}Earn</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Product Grid */}
        <View style={styles.grid}>
          {filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🔍</Text>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          ) : (
            filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                accentColor={activeCat.accentColor}
                cardBg={activeCat.cardBg}
                onScan={() => onNavigate('scan')}
                index={index}
              />
            ))
          )}
        </View>

        {/* Bottom trust banner */}
        <View style={styles.trustBanner}>
          <Text style={styles.trustEmoji}>🏭</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.trustTitle}>North India's Largest Manufacturer</Text>
            <Text style={styles.trustSub}>SRV Electricals — trusted since 2000. Scan any product QR to earn reward points!</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  // Header — NO shadow, NO border, NO black line
  header: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 10,
  },
  headerTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 18, textAlign: 'center', marginBottom: 12 },

  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#fff',
    borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11,
    borderWidth: 1.5, borderColor: Colors.border,
    marginBottom: 12,
  },
  searchInput: { flex: 1, color: Colors.textDark, fontSize: 14, padding: 0 },

  categoryScroll: { gap: 8, paddingBottom: 2 },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1, borderColor: Colors.border,
  },
  catEmoji: { fontSize: 14 },
  catLabel: { color: Colors.textDark, fontSize: 12, fontWeight: '700' },
  catLabelActive: { color: '#fff' },

  body: { flex: 1 },

  // Banner inside scroll — matches screenshot exactly
  catBanner: {
    marginHorizontal: 14, marginTop: 14, marginBottom: 16,
    borderRadius: 20,
    paddingHorizontal: 18, paddingVertical: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 10,
    elevation: 5,
  },
  bannerLeft: { flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 },
  catBannerEmoji: { fontSize: 36 },
  catBannerTitle: { color: '#fff', fontWeight: '800', fontSize: 17 },
  catBannerCount: { color: 'rgba(255,255,255,0.75)', fontSize: 11.5, marginTop: 2 },
  scanEarnBtn: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 11, paddingHorizontal: 13, paddingVertical: 10,
    alignItems: 'center',
  },
  scanEarnText: { color: '#fff', fontWeight: '700', fontSize: 11, textAlign: 'center' },

  // Grid
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 14 },

  // Card — screenshot jaisa
  productCard: {
    width: cardW,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderRadius: 18, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8,
    elevation: 3,
  },
  productImgBox: {
    height: 130, alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  productImg: { width: 95, height: 95 },
  badge: {
    position: 'absolute', top: 8, left: 8,
    borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  ptsTag: {
    position: 'absolute', top: 8, right: 8,
    borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  ptsTagText: { fontSize: 10, fontWeight: '700' },

  productInfo: { padding: 11 },
  productName: { color: Colors.textDark, fontSize: 12.5, fontWeight: '700', marginBottom: 3, lineHeight: 17 },
  productSub: { color: Colors.textMuted, fontSize: 10.5, marginBottom: 10 },

  // Full width scan button
  scanBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    borderWidth: 1, borderRadius: 10,
    paddingVertical: 9,
  },
  scanBtnText: { fontSize: 12, fontWeight: '700' },

  // Trust banner
  trustBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    margin: 14, marginTop: 4,
    backgroundColor: Colors.textDark,
    borderRadius: 16, padding: 16,
  },
  trustEmoji: { fontSize: 32 },
  trustTitle: { color: '#fff', fontWeight: '700', fontSize: 13 },
  trustSub: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 3, lineHeight: 16 },

  emptyState: { flex: 1, alignItems: 'center', paddingTop: 60, width: '100%' },
  emptyEmoji: { fontSize: 40, marginBottom: 12 },
  emptyText: { color: Colors.textMuted, fontSize: 14, fontWeight: '600' },
});