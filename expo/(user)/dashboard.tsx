import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Building2, ChevronRight, FileText, GraduationCap, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function DashboardScreen() {
  const { user, getDashboardStats, getUserApplications, institutions } = useAuth();
  const _stats = getDashboardStats();
  const applications = user ? getUserApplications(user.id) : [];

  const quickActions = [
    { 
      icon: <Building2 size={24} color="#fff" />, 
      label: 'Browse Institutions', 
      color: '#0891B2',
      onPress: () => router.push('/(user)/institutions')
    },
    { 
      icon: <GraduationCap size={24} color="#fff" />, 
      label: 'View Programs', 
      color: '#10B981',
      onPress: () => router.push('/(user)/institutions')
    },
    { 
      icon: <FileText size={24} color="#fff" />, 
      label: 'My Applications', 
      color: '#F59E0B',
      onPress: () => router.push('/(user)/applications')
    },
  ];

  const recentApplications = applications.slice(0, 3);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#F0FDFA' }]}>
            <Building2 size={24} color="#0891B2" />
          </View>
          <Text style={styles.statNumber}>{institutions.length}</Text>
          <Text style={styles.statLabel}>Institutions</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#FEF3C7' }]}>
            <FileText size={24} color="#F59E0B" />
          </View>
          <Text style={styles.statNumber}>{applications.length}</Text>
          <Text style={styles.statLabel}>Applications</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionCard, { backgroundColor: action.color }]}
              onPress={action.onPress}
              activeOpacity={0.9}
            >
              <View style={styles.actionIcon}>{action.icon}</View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Applications</Text>
          {applications.length > 3 && (
            <TouchableOpacity onPress={() => router.push('/(user)/applications')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {recentApplications.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No applications yet</Text>
            <Text style={styles.emptySubtext}>Start by browsing institutions and applying to programs</Text>
          </View>
        ) : (
          <View style={styles.applicationsList}>
            {recentApplications.map((app) => (
              <TouchableOpacity
                key={app.id}
                style={styles.applicationCard}
                onPress={() => router.push('/(user)/applications')}
              >
                <View style={styles.appInfo}>
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(app.status) }]} />
                  <View style={styles.appDetails}>
                    <Text style={styles.appProgram}>Application #{app.id.slice(-4)}</Text>
                    <Text style={styles.appStatus}>Status: {app.status.replace('_', ' ').toUpperCase()}</Text>
                  </View>
                </View>
                <ChevronRight size={20} color={Colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <TrendingUp size={24} color="#0891B2" />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Application Tip</Text>
          <Text style={styles.tipText}>
            Make sure to upload all required documents when applying. Check your application status regularly.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'pending': return '#F59E0B';
    case 'in_review': return '#3B82F6';
    case 'accepted': return '#22C55E';
    case 'rejected': return '#EF4444';
    default: return '#64748B';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  seeAll: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: 100,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  actionIcon: {
    marginBottom: 8,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  applicationsList: {
    gap: 12,
  },
  applicationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  appDetails: {
    flex: 1,
  },
  appProgram: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  appStatus: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emptyState: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  tipCard: {
    backgroundColor: '#F0FDFA',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 24,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
