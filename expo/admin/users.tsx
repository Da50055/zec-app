import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { CheckCircle, MapPin, Phone, User, XCircle } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function AdminUsersScreen() {
  const { users, getPendingUsers, approveUser } = useAuth();
  const pendingUsers = getPendingUsers();

  const handleApprove = (userId: string, name: string, approve: boolean) => {
    Alert.alert(
      approve ? 'Approve User' : 'Reject User',
      `Are you sure you want to ${approve ? 'approve' : 'reject'} ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: approve ? 'Approve' : 'Reject', onPress: () => approveUser(userId, approve) },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsHeader}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{users.length}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{pendingUsers.length}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pending Approvals ({pendingUsers.length})</Text>
        {pendingUsers.length === 0 ? (
          <View style={styles.emptyState}>
            <CheckCircle size={48} color={Colors.success} />
            <Text style={styles.emptyText}>No pending users</Text>
          </View>
        ) : (
          pendingUsers.map((user) => (
            <View key={user.id} style={styles.userCard}>
              <View style={styles.userHeader}>
                <View style={styles.avatar}>
                  <User size={24} color="#fff" />
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.fullName}</Text>
                  <View style={styles.userMeta}>
                    <Phone size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>+260 {user.phone}</Text>
                  </View>
                  <View style={styles.userMeta}>
                    <MapPin size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>{user.district}, {user.province}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]} onPress={() => handleApprove(user.id, user.fullName, false)}>
                  <XCircle size={18} color={Colors.danger} />
                  <Text style={styles.rejectText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]} onPress={() => handleApprove(user.id, user.fullName, true)}>
                  <CheckCircle size={18} color={Colors.success} />
                  <Text style={styles.approveText}>Approve</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Users ({users.length})</Text>
        {users.filter(u => u.role !== 'admin').map((user) => (
          <View key={user.id} style={styles.userCard}>
            <View style={styles.userHeader}>
              <View style={[styles.avatar, { backgroundColor: user.status === 'approved' ? Colors.success : Colors.warning }]}>
                <User size={20} color="#fff" />
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user.fullName}</Text>
                <View style={[styles.statusBadge, { backgroundColor: user.status === 'approved' ? '#D1FAE5' : '#FEF3C7' }]}>
                  <Text style={[styles.statusText, { color: user.status === 'approved' ? Colors.success : Colors.warning }]}>
                    {user.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  statsHeader: { flexDirection: 'row', padding: 16, gap: 12 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  statLabel: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 12 },
  emptyState: { backgroundColor: '#fff', borderRadius: 16, padding: 32, alignItems: 'center' },
  emptyText: { fontSize: 15, color: Colors.textSecondary, marginTop: 12 },
  userCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12 },
  userHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: '600', color: Colors.text },
  userMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  metaText: { fontSize: 13, color: Colors.textSecondary },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, borderRadius: 8, gap: 6 },
  rejectBtn: { backgroundColor: '#FEE2E2' },
  rejectText: { color: Colors.danger, fontWeight: '600' },
  approveBtn: { backgroundColor: '#D1FAE5' },
  approveText: { color: Colors.success, fontWeight: '600' },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginTop: 4 },
  statusText: { fontSize: 11, fontWeight: '700' },
});
