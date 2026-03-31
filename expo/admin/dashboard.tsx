import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Building2, FileText, LogOut, Users } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function AdminDashboardScreen() {
  const { getDashboardStats, logout } = useAuth();
  const stats = getDashboardStats();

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

  const statCards = [
    { icon: <Users size={24} color="#0891B2" />, label: 'Total Users', value: stats.totalUsers, color: '#F0FDFA' },
    { icon: <Building2 size={24} color="#10B981" />, label: 'Institutions', value: stats.totalInstitutions, color: '#D1FAE5' },
    { icon: <FileText size={24} color="#F59E0B" />, label: 'Applications', value: stats.totalApplications, color: '#FEF3C7' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome, Admin</Text>
        <Text style={styles.subtitle}>Manage the education platform</Text>
      </View>

      <View style={styles.statsGrid}>
        {statCards.map((card, index) => (
          <View key={index} style={[styles.statCard, { backgroundColor: card.color }]}>
            <View style={styles.statIcon}>{card.icon}</View>
            <Text style={styles.statValue}>{card.value}</Text>
            <Text style={styles.statLabel}>{card.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionList}>
          <TouchableOpacity style={styles.actionItem} onPress={() => router.push('/(admin)/institutions')}>
            <Building2 size={22} color={Colors.primary} />
            <Text style={styles.actionText}>Manage Institutions</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={() => router.push('/(admin)/users')}>
            <Users size={22} color={Colors.primary} />
            <Text style={styles.actionText}>Approve Users</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={() => router.push('/(admin)/applications')}>
            <FileText size={22} color={Colors.primary} />
            <Text style={styles.actionText}>Review Applications</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={22} color={Colors.danger} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 20, paddingTop: 24 },
  welcome: { fontSize: 24, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  subtitle: { fontSize: 15, color: Colors.textSecondary },
  statsGrid: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center' },
  statIcon: { marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  actionList: { backgroundColor: '#fff', borderRadius: 16 },
  actionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.divider, gap: 12 },
  actionText: { fontSize: 15, color: Colors.text, fontWeight: '500' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, gap: 12 },
  logoutText: { fontSize: 16, fontWeight: '600', color: Colors.danger },
});
