import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { router, useLocalSearchParams } from 'expo-router';
import { CheckCircle, ChevronRight, Clock, DollarSign, FileText, GraduationCap, Upload } from 'lucide-react-native';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ApplyScreen() {
  const { programId } = useLocalSearchParams<{ programId: string }>();
  const { programs, institutions, submitApplication, user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [documents, setDocuments] = useState<string[]>([]);

  const program = programs.find(p => p.id === programId);
  const institution = program ? institutions.find(i => i.id === program.institutionId) : null;

  if (!program || !institution || !user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Program not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddDocument = () => {
    const docTypes = ['Grade 12 Certificate', 'NRC Copy', 'Transcript', 'Recommendation Letter', 'Passport Photo'];
    const remaining = docTypes.filter(t => !documents.includes(t));
    
    if (remaining.length === 0) {
      Alert.alert('Info', 'All document types have been added');
      return;
    }

    Alert.alert(
      'Add Document',
      'Select document type',
      [
        ...remaining.map(type => ({
          text: type,
          onPress: () => setDocuments([...documents, type]),
        })),
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (documents.length === 0) {
      Alert.alert('Error', 'Please add at least one document');
      return;
    }

    Alert.alert(
      'Confirm Application',
      `You are about to apply for ${program.name} at ${institution.name}. Proceed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Submit',
          onPress: async () => {
            setIsSubmitting(true);
            try {
              await submitApplication({
                userId: user.id,
                programId: program.id,
                institutionId: institution.id,
                documents: documents.map((name, idx) => ({
                  id: `${Date.now()}-${idx}`,
                  name,
                  type: 'document',
                  url: '#',
                  uploadedAt: new Date().toISOString(),
                })),
              });
              Alert.alert(
                'Success!',
                'Your application has been submitted successfully.',
                [{ text: 'OK', onPress: () => router.replace('/(user)/applications') }]
              );
            } catch {
              Alert.alert('Error', 'Failed to submit application. Please try again.');
            } finally {
              setIsSubmitting(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Apply to Program</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.programCard}>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(program.category) }]}>
            <Text style={styles.categoryText}>{program.category}</Text>
          </View>
          <Text style={styles.programName}>{program.name}</Text>
          <Text style={styles.institutionName}>{institution.name}</Text>
          
          <View style={styles.programDetails}>
            <View style={styles.detailItem}>
              <Clock size={16} color={Colors.primary} />
              <Text style={styles.detailText}>{program.duration}</Text>
            </View>
            <View style={styles.detailItem}>
              <DollarSign size={16} color={Colors.primary} />
              <Text style={styles.detailText}>
                {program.currency} {program.tuitionFee.toLocaleString()}/year
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Entry Requirements</Text>
          <View style={styles.requirementsCard}>
            {program.requirements.map((req, index) => (
              <View key={index} style={styles.requirementItem}>
                <CheckCircle size={18} color={Colors.success} style={styles.requirementIcon} />
                <Text style={styles.requirementText}>{req}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Required Documents</Text>
          <Text style={styles.sectionSubtitle}>Add the documents you will submit with your application</Text>
          
          <View style={styles.documentsSection}>
            {documents.length === 0 ? (
              <View style={styles.emptyDocuments}>
                <FileText size={40} color={Colors.textMuted} />
                <Text style={styles.emptyText}>No documents added yet</Text>
                <Text style={styles.emptySubtext}>Tap "Add Document" to include required documents</Text>
              </View>
            ) : (
              <View style={styles.documentsList}>
                {documents.map((doc, index) => (
                  <View key={index} style={styles.documentItem}>
                    <View style={styles.documentInfo}>
                      <FileText size={20} color={Colors.primary} />
                      <Text style={styles.documentName}>{doc}</Text>
                    </View>
                    <TouchableOpacity 
                      style={styles.removeButton}
                      onPress={() => handleRemoveDocument(index)}
                    >
                      <Text style={styles.removeButtonText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
            
            <TouchableOpacity style={styles.addButton} onPress={handleAddDocument}>
              <Upload size={18} color={Colors.primary} />
              <Text style={styles.addButtonText}>Add Document</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoBox}>
          <GraduationCap size={20} color={Colors.primary} />
          <Text style={styles.infoText}>
            Your application will be reviewed by the institution. You will be notified once a decision is made.
          </Text>
        </View>

        <TouchableOpacity 
          style={[styles.submitButton, (isSubmitting || documents.length === 0) && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting || documents.length === 0}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.submitButtonText}>Submit Application</Text>
              <ChevronRight size={20} color="#fff" />
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={isSubmitting}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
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
    backgroundColor: Colors.primary,
    padding: 16,
    alignItems: 'center',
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
    padding: 16,
  },
  programCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  programName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  institutionName: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  programDetails: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  requirementsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  requirementIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  requirementText: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    lineHeight: 22,
  },
  documentsSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  emptyDocuments: {
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  documentsList: {
    gap: 12,
    marginBottom: 16,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
  },
  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  documentName: {
    fontSize: 15,
    color: Colors.text,
  },
  removeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FEE2E2',
    borderRadius: 6,
  },
  removeButtonText: {
    fontSize: 13,
    color: Colors.danger,
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: 12,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelButtonText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
});
