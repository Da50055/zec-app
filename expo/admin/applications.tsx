import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { Building2, CheckCircle, Clock, FileText, GraduationCap, User, XCircle } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function AdminApplicationsScreen() {
  const { applications, institutions, programs, users, updateApplicationStatus, getApplicationsByStatus } = useAuth();
  
  const getUserName = (id: string) => users.find(u => u.id === id)?.fullName || 'Unknown';
  const getProgramName = (id: string) => programs.find(p => p.id === id)?.name || 'Unknown';
  const getInstitutionName = (id: string) => institutions.find(i => i.id === id)?.name || 'Unknown';

  const handleStatusChange = (appId: string, newStatus: 'pending' | 'in_review' | 'accepted' | 'rejected') => {
    const statusLabels: Record<string, string> = {
      pending: 'Pending',
      in_review: 'In Review',
      accepted: 'Accepted',
      rejected: 'Rejected',
    };
    
    Alert.alert(
      'Update Status',
      `Change status to ${statusLabels[newStatus]}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Update', onPress: () => updateApplicationStatus(appId, newStatus) },
      ]
    );
  };

  const pendingApps = getApplicationsByStatus('pending');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsHeader}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{applications.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{pendingApps.length}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Applications ({applications.length})</Text>
        {applications.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No applications yet</Text>
          </View>
        ) : (
          applications.map((app) => (
            <View key={app.id} style={styles.appCard}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(app.status) }]}>
                <Text style={styles.statusText}>{app.status.replace('_', ' ').toUpperCase()}</Text>
              </View>
              
              <View style={styles.appInfo}>
                <View style={styles.infoRow}>
                  <GraduationCap size={16} color={Colors.primary} />
                  <Text style={styles.programText}>{getProgramName(app.programId)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Building2 size={16} color={Colors.textSecondary} />
                  <Text style={styles.institutionText}>{getInstitutionName(app.institutionId)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <User size={16} color={Colors.textSecondary} />
                  <Text style={styles.userText}>{getUserName(app.userId)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Clock size={16} color={Colors.textMuted} />
                  <Text style={styles.dateText}>{new Date(app.submittedAt).toLocaleDateString()}</Text>
                </View>
              </View>

              <View style={styles.actions}>
                {app.status !== 'rejected' && (
                  <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]} onPress={() => handleStatusChange(app.id, 'rejected')}>
                    <XCircle size={16} color={Colors.danger} />
                    <Text style={styles.rejectText}>Reject</Text>
                  </TouchableOpacity>
                )}
                {app.status !== 'accepted' && (
                  <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]} onPress={() => handleStatusChange(app.id, 'accepted')}>
                    <CheckCircle size={16} color={Colors.success} />
                    <Text style={styles.approveText}>Accept</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'pending': return '#FEF3C7';
    case 'in_review': return '#DBEAFE';
    case 'accepted': return '#D1FAE5';
    case 'rejected': return '#FEE2E2';
    default: return '#F1F5F9';
  }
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
  appCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12 },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 12 },
  statusText: { fontSize: 11, fontWeight: '700', color: Colors.text },
  appInfo: { gap: 8, marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  programText: { fontSize: 15, fontWeight: '600', color: Colors.text, flex: 1 },
  institutionText: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  userText: { fontSize: 13, color: Colors.textSecondary, flex: 1 },
  dateText: { fontSize: 12, color: Colors.textMuted },
  actions: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 10, borderRadius: 8, gap: 6 },
  rejectBtn: { backgroundColor: '#FEE2E2' },
  rejectText: { color: Colors.danger, fontWeight: '600', fontSize: 13 },
  approveBtn: { backgroundColor: '#D1FAE5' },
  approveText: { color: Colors.success, fontWeight: '600', fontSize: 13 },
});
