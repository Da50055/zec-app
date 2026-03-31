import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Building2, Clock, FileText, GraduationCap } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function ApplicationsScreen() {
  const { user, getUserApplications, institutions, programs } = useAuth();
  const applications = user ? getUserApplications(user.id) : [];

  const getInstitutionName = (id: string) => {
    return institutions.find(i => i.id === id)?.name || 'Unknown Institution';
  };

  const getProgramName = (id: string) => {
    return programs.find(p => p.id === id)?.name || 'Unknown Program';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Applications</Text>
        <Text style={styles.subtitle}>Track the status of your program applications</Text>
      </View>

      {applications.length === 0 ? (
        <View style={styles.emptyState}>
          <FileText size={64} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No Applications Yet</Text>
          <Text style={styles.emptyText}>
            Start by browsing institutions and applying to programs that interest you
          </Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => router.push('/(user)/institutions')}
          >
            <Text style={styles.browseButtonText}>Browse Institutions</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.applicationsList}>
          {applications.map((application) => (
            <View key={application.id} style={styles.applicationCard}>
              <View style={styles.cardHeader}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(application.status) }]}>
                  <Text style={styles.statusText}>
                    {application.status.replace('_', ' ').toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.dateText}>
                  {new Date(application.submittedAt).toLocaleDateString()}
                </Text>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.infoRow}>
                  <GraduationCap size={18} color={Colors.primary} />
                  <Text style={styles.programText}>{getProgramName(application.programId)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Building2 size={18} color={Colors.textSecondary} />
                  <Text style={styles.institutionText}>{getInstitutionName(application.institutionId)}</Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.documentsInfo}>
                  <FileText size={14} color={Colors.textMuted} />
                  <Text style={styles.documentsText}>
                    {application.documents.length} document{application.documents.length !== 1 ? 's' : ''}
                  </Text>
                </View>
                {application.status === 'pending' && (
                  <View style={styles.pendingInfo}>
                    <Clock size={14} color={Colors.warning} />
                    <Text style={styles.pendingText}>Awaiting review</Text>
                  </View>
                )}
              </View>

              {application.notes && (
                <View style={styles.notesSection}>
                  <Text style={styles.notesLabel}>Notes:</Text>
                  <Text style={styles.notesText}>{application.notes}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      )}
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
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  browseButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  applicationsList: {
    padding: 16,
    gap: 16,
  },
  applicationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.text,
  },
  dateText: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  cardBody: {
    gap: 10,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  programText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  institutionText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  documentsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  documentsText: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  pendingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pendingText: {
    fontSize: 12,
    color: Colors.warning,
    fontWeight: '500',
  },
  notesSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  notesLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
});
