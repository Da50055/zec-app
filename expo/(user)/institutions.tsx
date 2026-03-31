import Colors from '@/constants/colors';
import { institutionTypes } from '@/constants/zambia-data';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Building2, ChevronRight, MapPin, Search } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';

export default function InstitutionsScreen() {
  const { institutions } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredInstitutions = useMemo(() => {
    return institutions.filter(inst => {
      const matchesSearch = inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           inst.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           inst.district.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType ? inst.type === selectedType : true;
      return matchesSearch && matchesType;
    });
  }, [institutions, searchQuery, selectedType]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search institutions..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#94A3B8"
          />
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.typeFilter}
          contentContainerStyle={styles.typeFilterContent}
        >
          <TouchableOpacity
            style={[styles.typeChip, selectedType === null && styles.typeChipActive]}
            onPress={() => setSelectedType(null)}
          >
            <Text style={[styles.typeChipText, selectedType === null && styles.typeChipTextActive]}>All</Text>
          </TouchableOpacity>
          {institutionTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[styles.typeChip, selectedType === type.id && styles.typeChipActive]}
              onPress={() => setSelectedType(selectedType === type.id ? null : type.id)}
            >
              <Text style={[styles.typeChipText, selectedType === type.id && styles.typeChipTextActive]}>
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.resultsSection}>
        <Text style={styles.resultsCount}>
          {filteredInstitutions.length} {filteredInstitutions.length === 1 ? 'institution' : 'institutions'} found
        </Text>

        <View style={styles.institutionsList}>
          {filteredInstitutions.map((institution) => (
            <TouchableOpacity
              key={institution.id}
              style={styles.institutionCard}
              onPress={() => router.push(`/(user)/institution/${institution.id}`)}
              activeOpacity={0.9}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, { backgroundColor: getTypeColor(institution.type) }]}>
                  <Building2 size={28} color="#fff" />
                </View>
                <View style={styles.headerInfo}>
                  <Text style={styles.institutionName}>{institution.name}</Text>
                  <Text style={styles.institutionType}>{institution.type.charAt(0).toUpperCase() + institution.type.slice(1)}</Text>
                </View>
                <ChevronRight size={20} color={Colors.textMuted} />
              </View>

              <View style={styles.cardBody}>
                <View style={styles.infoRow}>
                  <MapPin size={16} color={Colors.textSecondary} />
                  <Text style={styles.infoText}>{institution.district}, {institution.province}</Text>
                </View>
                <Text style={styles.description} numberOfLines={2}>
                  {institution.description}
                </Text>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{institution.accreditation}</Text>
                </View>
                {institution.establishedYear && (
                  <Text style={styles.yearText}>Est. {institution.establishedYear}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {filteredInstitutions.length === 0 && (
          <View style={styles.emptyState}>
            <Building2 size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No institutions found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        )}
      </View>
    </ScrollView>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  typeFilter: {
    marginTop: 12,
  },
  typeFilterContent: {
    gap: 8,
    paddingRight: 16,
  },
  typeChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  typeChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  typeChipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  typeChipTextActive: {
    color: '#fff',
  },
  resultsSection: {
    padding: 16,
  },
  resultsCount: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  institutionsList: {
    gap: 12,
  },
  institutionCard: {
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
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  institutionName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  institutionType: {
    fontSize: 13,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  cardBody: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    backgroundColor: '#F0FDFA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  yearText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
});
