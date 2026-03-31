import Colors from '@/constants/colors';
import { districtsByProvince, provinces } from '@/constants/zambia-data';
import { useAuth } from '@/context/AuthContext';
import { formatNRC, formatPhone, formatPIN, validateEmail, validateNRC, validatePhone, validatePIN, validateRequired } from '@/utils/validation';
import { router } from 'expo-router';
import { ChevronDown, Eye, EyeOff, Mail, MapPin, Phone, User, Lock, Check } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    nrc: '',
    pin: '',
    confirmPin: '',
    province: '',
    district: '',
  });
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showProvinceModal, setShowProvinceModal] = useState(false);
  const [showDistrictModal, setShowDistrictModal] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!validateRequired(formData.fullName)) newErrors.fullName = 'Full name is required';
    if (!validatePhone(formData.phone)) newErrors.phone = 'Phone must be 9 digits';
    if (formData.email && !validateEmail(formData.email)) newErrors.email = 'Invalid email format';
    if (!validateNRC(formData.nrc)) newErrors.nrc = 'NRC must be 9 digits';
    if (!validatePIN(formData.pin)) newErrors.pin = 'PIN must be 4 digits';
    if (formData.pin !== formData.confirmPin) newErrors.confirmPin = 'PINs do not match';
    if (!formData.province) newErrors.province = 'Province is required';
    if (!formData.district) newErrors.district = 'District is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const result = await register({
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email || undefined,
        nrc: formData.nrc,
        pin: formData.pin,
        province: formData.province,
        district: formData.district,
      });
      
      if (result.success) {
        Alert.alert(
          'Registration Successful',
          result.message || 'Your account has been created. Please wait for approval.',
          [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }]
        );
      } else {
        Alert.alert('Registration Failed', result.message || 'Please try again');
      }
    } catch {
      Alert.alert('Error', 'An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => { 
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const availableDistricts = formData.province ? districtsByProvince[formData.province as keyof typeof districtsByProvince] : [];

  const renderInput = (
    field: string,
    placeholder: string,
    icon: React.ReactNode,
    keyboardType: 'default' | 'email-address' | 'phone-pad' | 'number-pad' = 'default',
    secure = false,
    showValue = false,
    onToggle?: () => void,
    maxLength?: number,
    formatter?: (text: string) => string
  ) => (
    <View>
      <View style={[styles.inputContainer, errors[field] && styles.inputError]}>
        {icon}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={formData[field as keyof typeof formData]}
          onChangeText={(text) => updateField(field, formatter ? formatter(text) : text)}
          keyboardType={keyboardType}
          secureTextEntry={secure && !showValue}
          maxLength={maxLength}
          editable={!isLoading}
          testID={`${field}-input`}
        />
        {onToggle && (
          <TouchableOpacity onPress={onToggle} style={styles.eyeIcon}>
            {showValue ? <EyeOff size={20} color="#64748B" /> : <Eye size={20} color="#64748B" />}
          </TouchableOpacity>
        )}
      </View>
      {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
    </View>
  );

  const renderPicker = (field: 'province' | 'district', label: string, items: readonly string[], showModal: boolean, setShowModal: (show: boolean) => void) => (
    <View>
      <TouchableOpacity 
        style={[styles.pickerContainer, errors[field] && styles.inputError]}
        onPress={() => setShowModal(true)}
      >
        <MapPin size={20} color="#64748B" style={{ marginRight: 12 }} />
        <Text style={[styles.pickerText, !formData[field] && styles.pickerPlaceholder]}>
          {formData[field] || label}
        </Text>
        <ChevronDown size={20} color="#64748B" />
      </TouchableOpacity>
      {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
      
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select {field === 'province' ? 'Province' : 'District'}</Text>
            <ScrollView style={styles.modalList}>
              {items.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.modalItem}
                  onPress={() => {
                    updateField(field, item);
                    if (field === 'province') updateField('district', '');
                    setShowModal(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                  {formData[field] === item && <Check size={20} color="#0891B2" />}
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={styles.modalClose}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join Zambia Education Connect</Text>
          </View>

          <View style={styles.form}>
            {renderInput('fullName', 'Full Name', <User size={20} color="#64748B" style={styles.inputIcon} />)}
            {renderInput('phone', 'Phone Number (9 digits)', <Phone size={20} color="#64748B" style={styles.inputIcon} />, 'phone-pad', false, false, undefined, 9, formatPhone)}
            {formData.phone.length > 0 && formData.phone.length !== 9 && (
              <Text style={styles.hintText}>Phone must be 9 digits</Text>
            )}
            {renderInput('email', 'Email (optional)', <Mail size={20} color="#64748B" style={styles.inputIcon} />, 'email-address')}
            {renderInput('nrc', 'NRC Number (9 digits)', <User size={20} color="#64748B" style={styles.inputIcon} />, 'number-pad', false, false, undefined, 9, formatNRC)}
            {formData.nrc.length > 0 && formData.nrc.length !== 9 && (
              <Text style={styles.hintText}>NRC must be 9 digits</Text>
            )}
            {renderInput('pin', 'Create PIN (4 digits)', <Lock size={20} color="#64748B" style={styles.inputIcon} />, 'number-pad', true, showPin, () => setShowPin(!showPin), 4, formatPIN)}
            {formData.pin.length > 0 && formData.pin.length !== 4 && (
              <Text style={styles.hintText}>PIN must be 4 digits</Text>
            )}
            {renderInput('confirmPin', 'Confirm PIN (4 digits)', <Lock size={20} color="#64748B" style={styles.inputIcon} />, 'number-pad', true, showConfirmPin, () => setShowConfirmPin(!showConfirmPin), 4, formatPIN)}
            
            {renderPicker('province', 'Select Province', provinces, showProvinceModal, setShowProvinceModal)}
            {renderPicker('district', 'Select District', availableDistricts, showDistrictModal, setShowDistrictModal)}

            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleRegister}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  form: {
    gap: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    height: 56,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  eyeIcon: {
    padding: 4,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 12,
    marginLeft: 4,
  },
  hintText: {
    color: Colors.warning,
    fontSize: 12,
    marginLeft: 4,
    marginTop: -8,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    height: 56,
  },
  pickerText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  pickerPlaceholder: {
    color: Colors.textMuted,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  loginText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
  loginLink: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  modalList: {
    maxHeight: 400,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  modalItemText: {
    fontSize: 16,
    color: Colors.text,
  },
  modalClose: {
    marginTop: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  modalCloseText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
