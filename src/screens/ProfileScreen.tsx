import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Modal, TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../types';
import { Colors } from '../styles/theme';

interface Props {
  onNavigate: (screen: Screen) => void;
}

interface UserProfile {
  name: string; phone: string; email: string; city: string;
  state: string; pincode: string; address: string;
  gstHolderName: string; panHolderName: string;
  gstNumber: string; panNumber: string; dealerCode: string; initials: string;
}

const defaultProfile: UserProfile = {
  name: 'Harshvardhan', phone: '9162038214', email: '',
  city: 'Mansa', state: 'Punjab', pincode: '151505',
  address: 'X9HR+PC8, Green Valley Colony, Mansa, Punjab 151505, India',
  gstHolderName: 'Harshvardhan', panHolderName: '', gstNumber: 'BIBPB7675A',
  panNumber: '', dealerCode: '215548', initials: 'HV',
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={[styles.infoValue, !value && styles.infoValueEmpty]}>
      {value || 'Not provided'}
    </Text>
  </View>
);

export function ProfileScreen({ onNavigate }: Props) {
  const [showEdit, setShowEdit] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [draft, setDraft] = useState<UserProfile>(defaultProfile);

  const handleSave = () => {
    const parts = draft.name.trim().split(' ');
    const initials = parts.map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'HV';
    setProfile({ ...draft, initials });
    setShowEdit(false);
  };

  const menuItems = [
    { icon: 'gift-outline', iconColor: Colors.primary, bg: '#FFF0F0', label: 'My Redemption', action: () => onNavigate('wallet') },
    { icon: 'swap-vertical-outline', iconColor: Colors.primary, bg: '#FFF0F0', label: 'Transfer Points', action: () => {} },
    { icon: 'bag-handle-outline', iconColor: Colors.primary, bg: '#FFF0F0', label: 'My Orders', action: () => {} },
    { icon: 'card-outline', iconColor: Colors.warning, bg: '#FFF8E1', label: 'Bank Details', action: () => {} },
    { icon: 'people-outline', iconColor: Colors.blue, bg: '#EFF4FF', label: 'Refer To A Friend', action: () => {} },
    { icon: 'help-circle-outline', iconColor: Colors.success, bg: Colors.successLight, label: 'Need Help', action: () => {} },
    { icon: 'pricetag-outline', iconColor: Colors.warning, bg: '#FFF8E1', label: 'Offers', action: () => {} },
  ];

  const settingsItems = [
    { icon: 'notifications-outline', iconColor: Colors.warning, bg: '#FFF8E1', label: 'Notifications', badge: true },
    { icon: 'settings-outline', iconColor: '#888', bg: '#F5F5FB', label: 'App Settings', badge: false },
    { icon: 'qr-code-outline', iconColor: Colors.blue, bg: '#EFF4FF', label: 'Scan History', badge: false },
    { icon: 'call-outline', iconColor: Colors.success, bg: Colors.successLight, label: 'Contact Support', badge: false },
  ];

  const stats = [
    { value: '24', label: 'Scans', color: Colors.primary },
    { value: '4,250', label: 'Points', color: Colors.gold },
    { value: '6', label: 'Rewards', color: Colors.success },
  ];

  const kycComplete = !!profile.panNumber && !!profile.gstNumber;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More</Text>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatarWrap}>
              <LinearGradient colors={['#FF6B6B', '#FF4444']} style={styles.avatar}>
                <Text style={styles.avatarText}>{profile.initials}</Text>
              </LinearGradient>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>L3</Text>
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profilePhone}>{profile.phone}</Text>
              {!!profile.dealerCode && (
                <View style={styles.dealerRow}>
                  <Ionicons name="keypad-outline" size={12} color={Colors.textMuted} />
                  <Text style={styles.dealerText}>Dealer: {profile.dealerCode}</Text>
                </View>
              )}
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={12} color={Colors.textMuted} />
                <Text style={styles.locationText}>{profile.city}{profile.state ? `, ${profile.state}` : ''}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => { setDraft(profile); setShowEdit(true); }} style={styles.editBtn}>
              <Ionicons name="create-outline" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Gold strip */}
          <View style={styles.goldStrip}>
            <View style={styles.goldDot} />
            <Ionicons name="star" size={14} color={Colors.warning} />
            <Text style={styles.goldText}>Gold Member</Text>
            <Text style={styles.goldHint}>750 pts to Platinum →</Text>
          </View>
        </View>

        {/* Profile Details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <Text style={styles.detailsTitle}>Profile Details</Text>
            <TouchableOpacity onPress={() => { setDraft(profile); setShowEdit(true); }} style={styles.editSmallBtn}>
              <Ionicons name="create-outline" size={12} color={Colors.primary} />
              <Text style={styles.editSmallText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {!kycComplete ? (
            <View style={styles.kycWarn}>
              <Text style={{ fontSize: 15 }}>⚠️</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.kycWarnTitle}>Complete KYC to unlock all features</Text>
                <Text style={styles.kycWarnSub}>Add PAN & GST details to get verified</Text>
              </View>
            </View>
          ) : (
            <View style={styles.kycOk}>
              <Text style={{ fontSize: 15 }}>✅</Text>
              <Text style={styles.kycOkText}>KYC Verified — Profile Complete</Text>
            </View>
          )}

          <InfoRow label="Mobile Number" value={profile.phone} />
          <InfoRow label="Email ID" value={profile.email} />
          <InfoRow label="State" value={profile.state} />
          <InfoRow label="City" value={profile.city} />
          <InfoRow label="Pincode" value={profile.pincode} />
          <InfoRow label="GST Holder Name" value={profile.gstHolderName} />
          <InfoRow label="GST Number" value={profile.gstNumber} />
          <InfoRow label="PAN Holder Name" value={profile.panHolderName} />
          <InfoRow label="PAN Number" value={profile.panNumber} />
          <InfoRow label="Dealer Code" value={profile.dealerCode} />
        </View>

        {/* Menu Items */}
        <View style={styles.menuCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              onPress={item.action}
              style={[styles.menuRow, i < menuItems.length - 1 && styles.menuRowBorder]}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={18} color={item.iconColor} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color="#D0D0E0" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.menuCard}>
          {settingsItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.menuRow, i < settingsItems.length - 1 && styles.menuRowBorder]}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={18} color={item.iconColor} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.badge && <View style={styles.notifDot} />}
              <Ionicons name="chevron-forward" size={16} color="#D0D0E0" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats */}
        <LinearGradient colors={['#2D3561', '#3D4575']} style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Ionicons name="star" size={18} color={Colors.gold} />
            <Text style={styles.statsTitle}>Your Stats</Text>
          </View>
          <View style={styles.statsRow}>
            {stats.map((s, i) => (
              <View key={i} style={styles.statBox}>
                <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={16} color={Colors.primary} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Edit Modal */}
      <Modal visible={showEdit} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={StyleSheet.absoluteFillObject} onPress={() => setShowEdit(false)} />
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setShowEdit(false)} style={styles.modalCloseBtn}>
                <Ionicons name="close" size={16} color="#888" />
              </TouchableOpacity>
            </View>

            {/* Avatar */}
            <View style={styles.modalAvatarRow}>
              <LinearGradient colors={['#FF6B6B', '#FF4444']} style={styles.modalAvatar}>
                <Text style={styles.modalAvatarText}>{draft.initials}</Text>
              </LinearGradient>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.editSectionTitle}>PERSONAL INFO</Text>
              {[
                { label: 'Full Name', key: 'name', type: 'default' },
                { label: 'Phone Number', key: 'phone', type: 'phone-pad' },
                { label: 'Email', key: 'email', type: 'email-address' },
                { label: 'City', key: 'city', type: 'default' },
                { label: 'State', key: 'state', type: 'default' },
                { label: 'Pincode', key: 'pincode', type: 'number-pad' },
                { label: 'Address', key: 'address', type: 'default' },
              ].map(f => (
                <View key={f.key} style={styles.editField}>
                  <Text style={styles.editFieldLabel}>{f.label}</Text>
                  <TextInput
                    style={styles.editFieldInput}
                    value={(draft as any)[f.key]}
                    onChangeText={v => setDraft(d => ({ ...d, [f.key]: v }))}
                    keyboardType={f.type as any}
                    placeholder={f.label}
                    placeholderTextColor="#C0C0D0"
                  />
                </View>
              ))}

              <Text style={[styles.editSectionTitle, { marginTop: 16 }]}>BUSINESS INFO</Text>
              {[
                { label: 'GST Holder Name', key: 'gstHolderName' },
                { label: 'GST Number', key: 'gstNumber' },
                { label: 'PAN Holder Name', key: 'panHolderName' },
                { label: 'PAN Number', key: 'panNumber' },
                { label: 'Dealer Code', key: 'dealerCode' },
              ].map(f => (
                <View key={f.key} style={styles.editField}>
                  <Text style={styles.editFieldLabel}>{f.label}</Text>
                  <TextInput
                    style={styles.editFieldInput}
                    value={(draft as any)[f.key]}
                    onChangeText={v => setDraft(d => ({ ...d, [f.key]: v }))}
                    placeholder={f.label}
                    placeholderTextColor="#C0C0D0"
                  />
                </View>
              ))}

              <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
                <Ionicons name="checkmark" size={18} color="#fff" />
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>
              <View style={{ height: 32 }} />
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: '#fff', paddingTop: 56, paddingBottom: 16, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  headerTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 18, textAlign: 'center' },

  body: { flex: 1, padding: 12 },

  profileCard: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border,
    borderRadius: 24, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8,
    elevation: 3,
  },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 72, height: 72, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '900' },
  levelBadge: {
    position: 'absolute', bottom: -4, right: -4,
    width: 26, height: 26, backgroundColor: Colors.gold,
    borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  levelText: { color: '#B8860B', fontSize: 9, fontWeight: '900' },
  profileInfo: { flex: 1 },
  profileName: { color: Colors.textDark, fontWeight: '900', fontSize: 15 },
  profilePhone: { color: Colors.textMuted, fontSize: 13, marginTop: 2 },
  dealerRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  dealerText: { color: Colors.textMuted, fontSize: 11 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  locationText: { color: Colors.textMuted, fontSize: 11 },
  editBtn: {
    width: 40, height: 40, backgroundColor: '#FFF0F0',
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  goldStrip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FFF8E1', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8,
    borderWidth: 1, borderColor: 'rgba(255,213,79,0.3)',
  },
  goldDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.gold },
  goldText: { color: '#B8860B', fontSize: 12, fontWeight: '700' },
  goldHint: { color: '#B8860B', fontSize: 10, marginLeft: 'auto' as any },

  detailsCard: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border,
    borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6,
    elevation: 2,
  },
  detailsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  detailsTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 13 },
  editSmallBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,107,107,0.08)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
  },
  editSmallText: { color: Colors.primary, fontSize: 12, fontWeight: '700' },

  kycWarn: {
    backgroundColor: '#fffbeb', borderWidth: 1, borderColor: '#fcd34d',
    borderRadius: 10, padding: 10, flexDirection: 'row', gap: 8, marginBottom: 12,
  },
  kycWarnTitle: { color: '#92400e', fontWeight: '700', fontSize: 12 },
  kycWarnSub: { color: '#b45309', fontSize: 11, marginTop: 2 },
  kycOk: {
    backgroundColor: '#f0fff4', borderWidth: 1, borderColor: '#bbf7d0',
    borderRadius: 10, padding: 10, flexDirection: 'row', gap: 8, marginBottom: 12, alignItems: 'center',
  },
  kycOkText: { color: '#15803d', fontWeight: '700', fontSize: 12 },

  infoRow: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f5f5fb', flexDirection: 'row', gap: 8 },
  infoLabel: { color: Colors.textMuted, fontSize: 12, width: 130, paddingTop: 1 },
  infoValue: { color: Colors.textDark, fontSize: 13, fontWeight: '600', flex: 1 },
  infoValueEmpty: { color: '#D0D0E0', fontStyle: 'italic', fontWeight: '400' },

  menuCard: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border,
    borderRadius: 16, overflow: 'hidden', marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6,
    elevation: 2,
  },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5FB' },
  menuIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, color: Colors.textDark, fontSize: 14, fontWeight: '600' },
  notifDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginRight: 4 },

  sectionTitle: { color: Colors.textDark, fontWeight: '700', fontSize: 13, marginBottom: 8, paddingHorizontal: 4 },

  statsCard: { borderRadius: 16, padding: 16, marginBottom: 12 },
  statsHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  statsTitle: { color: '#fff', fontWeight: '700', fontSize: 14 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12,
    padding: 12, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  statValue: { fontWeight: '900', fontSize: 20 },
  statLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    paddingVertical: 14, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#FFE5E5', borderRadius: 16, marginBottom: 4,
  },
  logoutText: { color: Colors.primary, fontWeight: '700', fontSize: 14 },

  // Modal
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.55)' },
  modalSheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 16, paddingBottom: 0, maxHeight: '92%',
    shadowColor: '#000', shadowOffset: { width: 0, height: -8 }, shadowOpacity: 0.18, shadowRadius: 20,
    elevation: 20,
  },
  modalHandle: { width: 40, height: 4, backgroundColor: '#E0E0F0', borderRadius: 99, alignSelf: 'center', marginVertical: 12 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { color: Colors.textDark, fontWeight: '900', fontSize: 16 },
  modalCloseBtn: { width: 32, height: 32, backgroundColor: '#F5F5FB', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  modalAvatarRow: { alignItems: 'center', marginBottom: 20 },
  modalAvatar: { width: 80, height: 80, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  modalAvatarText: { color: '#fff', fontSize: 24, fontWeight: '900' },

  editSectionTitle: { color: Colors.textMuted, fontSize: 10.5, fontWeight: '700', letterSpacing: 1.5, marginBottom: 12 },
  editField: { marginBottom: 12 },
  editFieldLabel: { color: Colors.textMuted, fontSize: 11, fontWeight: '600', marginBottom: 6 },
  editFieldInput: {
    backgroundColor: '#F8F7FF', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    color: Colors.textDark, fontSize: 14, borderWidth: 1, borderColor: Colors.border,
  },
  saveBtn: {
    backgroundColor: Colors.primary, borderRadius: 14, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12,
    elevation: 8,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
