import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Building2, Calendar, ChevronRight, Clock, DollarSign, FileText, GraduationCap, Mail, MapPin, Phone } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function InstitutionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { institutions, getInstitutionPrograms } = useAuth();
  
  const institution = institutions.find(i => i.id === id);
  const programs = institution ? getInstitutionPrograms(institution.id) : [];

  if (!institution) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Institution not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleCall = () => {
    void Linking.openURL(`tel:${institution.phone}`);
  };

  const handleEmail = () => {
    void Linking.openURL(`mailto:${institution.email}`);
  };

  const handleWebsite = () => {
    if (institution.website) {
      void Linking.openURL(`https://${institution.website}`);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{institution.name}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={[styles.iconContainer, { backgroundColor: getTypeColor(institution.type) }]}>
            <Building2 size={48} color="#fff" />
          </View>
          <Text style={styles.institutionName}>{institution.name}</Text>
          <Text style={styles.institutionType}>
            {institution.type.charAt(0).toUpperCase() + institution.type.slice(1)} • Est. {institution.establishedYear || 'N/A'}
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{institution.accreditation}</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.infoCard}>
            <TouchableOpacity style={styles.infoRow} onPress={handleCall}>
              <Phone size={20} color={Colors.primary} />
              <Text style={styles.infoText}>+260 {institution.phone}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.infoRow} onPress={handleEmail}>
              <Mail size={20} color={Colors.primary} />
              <Text style={styles.infoText}>{institution.email}</Text>
            </TouchableOpacity>
            
            <View style={styles.infoRow}>
              <MapPin size={20} color={Colors.primary} />
              <Text style={styles.infoText}>{institution.address}, {institution.district}, {institution.province}</Text>
            </View>
            
            {institution.website && (
              <TouchableOpacity style={styles.infoRow} onPress={handleWebsite}>
                <FileText size={20} color={Colors.primary} />
                <Text style={[styles.infoText, styles.linkText]}>{institution.website}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.infoCard}>
            <Text style={styles.description}>{institution.description}</Text>
          </View>
        </View>

        <View style={styles.programsSection}>
          <Text style={styles.sectionTitle}>Available Programs ({programs.length})</Text>
          
          {programs.length === 0 ? (
            <View style={styles.emptyPrograms}>
              <GraduationCap size={40} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No programs available</Text>
            </View>
          ) : (
            <View style={styles.programsList}>
              {programs.map((program) => (
                <TouchableOpacity
                  key={program.id}
                  style={styles.programCard}
                  onPress={() => router.push(`/(user)/apply/${program.id}`)}
                >
                  <View style={styles.programHeader}>
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(program.category) }]}>
                      <Text style={styles.categoryText}>{program.category}</Text>
                    </View>
                    <ChevronRight size={20} color={Colors.textMuted} />
                  </View>
                  
                  <Text style={styles.programName}>{program.name}</Text>
                  
                  <View style={styles.programDetails}>
                    <View style={styles.detailItem}>
                      <Clock size={14} color={Colors.textSecondary} />
                      <Text style={styles.detailText}>{program.duration}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <DollarSign size={14} color={Colors.textSecondary} />
                      <Text style={styles.detailText}>
                        {program.currency} {program.tuitionFee.toLocaleString()}
                      </Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Calendar size={14} color={Colors.textSecondary} />
                      <Text style={styles.detailText}>{program.intakeMonths.join(', ')}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function getTypeColor(type: string): string {
  switch (type) {
    case 'university': return '#0891B2';
    case 'college': return '#10B981';
    case 'institute': return '#F59E0B';
    default: return '#64748B';
  }
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Engineering': '#DBEAFE',
    'Medicine & Health Sciences': '#FEE2E2',
    'Business & Economics': '#FEF3C7',
    'Education': '#D1FAE5',
    'Law': '#E0E7FF',
    'Agriculture': '#F3E8FF',
    'Natural Sciences': '#ECFDF5',
    'Social Sciences': '#FDF4FF',
    'Arts & Humanities': '#FFF7ED',
    'Information Technology': '#F0FDFA',
    'Nursing': '#FCE7F3',
    'Vocational Training': '#F0F9FF',
  };
  return colors[category] || '#F1F5F9';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.primary,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: Colors.text,
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  institutionName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  institutionType: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#F0FDFA',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
  infoSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  infoText: {
    fontSize: 15,
    color: Colors.text,
    marginLeft: 12,
    flex: 1,
  },
  linkText: {
    color: Colors.primary,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  programsSection: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 32,
  },
  emptyPrograms: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  programsList: {
    gap: 12,
  },
  programCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  programHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text,
  },
  programName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  programDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
