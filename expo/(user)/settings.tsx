import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { formatPIN } from '@/utils/validation';
import { router } from 'expo-router';
import { Lock, LogOut, Mail, MapPin, Phone, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';

export default function SettingsScreen() {
  const { user, logout, changePIN } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Logout', 
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/');
        }
      },
    ]);
  };

  const handleChangePin = async () => {
    if (!user) return;
    if (newPin.length !== 4) { Alert.alert('Error', 'PIN must be 4 digits'); return; }
    if (newPin !== confirmPin) { Alert.alert('Error', 'PINs do not match'); return; }
    setIsLoading(true);
    const result = await changePIN(user.id, currentPin, newPin);
    setIsLoading(false);
    if (result.success) {
      Alert.alert('Success', 'PIN changed');
      setShowModal(false);
      setCurrentPin(''); setNewPin(''); setConfirmPin('');
    } else { Alert.alert('Error', result.message || 'Failed'); }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatar}><User size={40} color="#fff" /></View>
        <Text style={styles.name}>{user?.fullName}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{user?.status?.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoItem}>
          <Phone size={18} color={Colors.textSecondary} />
          <Text style={styles.infoText}>+260 {user?.phone}</Text>
        </View>
        {user?.email && (
          <View style={styles.infoItem}>
            <Mail size={18} color={Colors.textSecondary} />
            <Text style={styles.infoText}>{user.email}</Text>
          </View>
        )}
        <View style={styles.infoItem}>
          <MapPin size={18} color={Colors.textSecondary} />
          <Text style={styles.infoText}>{user?.district}, {user?.province}</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <TouchableOpacity style={styles.menuItem} onPress={() => setShowModal(true)}>
          <Lock size={22} color={Colors.primary} />
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Change PIN</Text>
            <Text style={styles.menuSubtitle}>Update your security PIN</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={22} color={Colors.danger} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Change PIN</Text>
            <Text style={styles.pinLabel}>Current PIN</Text>
            <TextInput style={styles.pinInput} value={currentPin} onChangeText={(t) => setCurrentPin(formatPIN(t))} keyboardType="number-pad" maxLength={4} secureTextEntry placeholder="Current PIN" />
            <Text style={styles.pinLabel}>New PIN</Text>
            <TextInput style={styles.pinInput} value={newPin} onChangeText={(t) => setNewPin(formatPIN(t))} keyboardType="number-pad" maxLength={4} secureTextEntry placeholder="New PIN" />
            <Text style={styles.pinLabel}>Confirm PIN</Text>
            <TextInput style={styles.pinInput} value={confirmPin} onChangeText={(t) => setConfirmPin(formatPIN(t))} keyboardType="number-pad" maxLength={4} secureTextEntry placeholder="Confirm PIN" />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleChangePin} disabled={isLoading}>
                <Text style={styles.saveButtonText}>{isLoading ? 'Saving...' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  profileSection: { backgroundColor: Colors.primary, padding: 24, alignItems: 'center' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  statusBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  infoSection: { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16 },
  infoItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  infoText: { fontSize: 15, color: Colors.text },
  menuSection: { marginHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 8 },
  menuContent: { flex: 1, marginLeft: 12 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  menuSubtitle: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, gap: 12 },
  logoutText: { fontSize: 16, fontWeight: '600', color: Colors.danger },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text, marginBottom: 20, textAlign: 'center' },
  pinLabel: { fontSize: 14, color: Colors.textSecondary, marginBottom: 8 },
  pinInput: { backgroundColor: Colors.background, borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 16 },
  modalButtons: { flexDirection: 'row', gap: 12 },
  cancelButton: { flex: 1, backgroundColor: Colors.background, padding: 16, borderRadius: 12, alignItems: 'center' },
  cancelButtonText: { fontSize: 16, fontWeight: '600', color: Colors.text },
  saveButton: { flex: 1, backgroundColor: Colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  saveButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});
