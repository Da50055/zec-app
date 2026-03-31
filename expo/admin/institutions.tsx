import Colors from '@/constants/colors';
// Unused imports removed
import { useAuth } from '@/context/AuthContext';
import { Building2, Plus, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';

export default function AdminInstitutionsScreen() {
  const { institutions, addInstitution, deleteInstitution } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'university' as const,
    province: '',
    district: '',
    address: '',
    phone: '',
    email: '',
    description: '',
    accreditation: 'Ministry of Higher Education',
  });

  const handleAdd = async () => {
    if (!formData.name || !formData.province || !formData.district) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    await addInstitution({ ...formData, website: '' });
    setShowAddModal(false);
    setFormData({
      name: '',
      type: 'university',
      province: '',
      district: '',
      address: '',
      phone: '',
      email: '',
      description: '',
      accreditation: 'Ministry of Higher Education',
    });
    Alert.alert('Success', 'Institution added successfully');
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Delete Institution',
      `Are you sure you want to delete ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteInstitution(id) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Institutions ({institutions.length})</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list}>
        {institutions.map((inst) => (
          <View key={inst.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.icon, { backgroundColor: getTypeColor(inst.type) }]}>
                <Building2 size={20} color="#fff" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.name}>{inst.name}</Text>
                <Text style={styles.type}>{inst.type} • {inst.district}</Text>
              </View>
              <TouchableOpacity onPress={() => handleDelete(inst.id, inst.name)}>
                <Trash2 size={20} color={Colors.danger} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal visible={showAddModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Institution</Text>
            <ScrollView style={styles.form}>
              <TextInput style={styles.input} placeholder="Name" value={formData.name} onChangeText={(t) => setFormData({...formData, name: t})} />
              <TextInput style={styles.input} placeholder="Province" value={formData.province} onChangeText={(t) => setFormData({...formData, province: t})} />
              <TextInput style={styles.input} placeholder="District" value={formData.district} onChangeText={(t) => setFormData({...formData, district: t})} />
              <TextInput style={styles.input} placeholder="Phone" value={formData.phone} onChangeText={(t) => setFormData({...formData, phone: t})} keyboardType="phone-pad" />
              <TextInput style={styles.input} placeholder="Email" value={formData.email} onChangeText={(t) => setFormData({...formData, email: t})} keyboardType="email-address" />
              <TextInput style={[styles.input, styles.textArea]} placeholder="Description" value={formData.description} onChangeText={(t) => setFormData({...formData, description: t})} multiline numberOfLines={3} />
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddModal(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
                <Text style={styles.saveText}>Add Institution</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, gap: 6 },
  addButtonText: { color: '#fff', fontWeight: '600' },
  list: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  cardInfo: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: Colors.text },
  type: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text, marginBottom: 16, textAlign: 'center' },
  form: { maxHeight: 400 },
  input: { backgroundColor: Colors.background, borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 12 },
  textArea: { height: 80, textAlignVertical: 'top' },
  modalButtons: { flexDirection: 'row', gap: 12, marginTop: 16 },
  cancelBtn: { flex: 1, backgroundColor: Colors.background, padding: 16, borderRadius: 12, alignItems: 'center' },
  cancelText: { fontSize: 16, fontWeight: '600', color: Colors.text },
  saveBtn: { flex: 1, backgroundColor: Colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  saveText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});
