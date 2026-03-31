import Colors from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { formatNRC, formatPIN, validateNRC, validatePIN } from '@/utils/validation';
import { router } from 'expo-router';
import { Eye, EyeOff, GraduationCap, Lock, User } from 'lucide-react-native';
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const { login, adminLogin } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [nrc, setNrc] = useState('');
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{nrc?: string; username?: string; pin?: string}>({});

  const validate = () => {
    const newErrors: {nrc?: string; username?: string; pin?: string} = {};
    
    if (isAdmin) {
      if (!username.trim()) newErrors.username = 'Username is required';
    } else {
      if (!validateNRC(nrc)) newErrors.nrc = 'NRC must be 9 digits';
    }
    
    if (!validatePIN(pin)) newErrors.pin = 'PIN must be 4 digits';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    
    setIsLoading(true);
    try {
      const result = isAdmin 
        ? await adminLogin(username, pin)
        : await login(nrc, pin);
      
      if (result.success) {
        if (isAdmin) {
          router.replace('/(admin)/dashboard');
        } else {
          router.replace('/(user)/dashboard');
        }
      } else {
        Alert.alert('Login Failed', result.message || 'Invalid credentials');
      }
    } catch {
      Alert.alert('Error', 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNrcChange = (text: string) => {
    const formatted = formatNRC(text);
    setNrc(formatted);
    if (errors.nrc) setErrors({ ...errors, nrc: undefined });
  };

  const handlePinChange = (text: string) => {
    const formatted = formatPIN(text);
    setPin(formatted);
    if (errors.pin) setErrors({ ...errors, pin: undefined });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <GraduationCap size={50} color="#0891B2" />
            </View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your account</Text>
          </View>

          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={[styles.tab, !isAdmin && styles.tabActive]}
              onPress={() => setIsAdmin(false)}
            >
              <Text style={[styles.tabText, !isAdmin && styles.tabTextActive]}>Student</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, isAdmin && styles.tabActive]}
              onPress={() => setIsAdmin(true)}
            >
              <Text style={[styles.tabText, isAdmin && styles.tabTextActive]}>Admin</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            {isAdmin ? (
              <View style={styles.inputContainer}>
                <User size={20} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Username"
                  value={username}
                  onChangeText={(text) => {
                    setUsername(text);
                    if (errors.username) setErrors({ ...errors, username: undefined });
                  }}
                  autoCapitalize="none"
                  editable={!isLoading}
                  testID="username-input"
                />
              </View>
            ) : (
              <View style={styles.inputContainer}>
                <User size={20} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, errors.nrc && styles.inputError]}
                  placeholder="NRC Number (9 digits)"
                  value={nrc}
                  onChangeText={handleNrcChange}
                  keyboardType="number-pad"
                  maxLength={9}
                  editable={!isLoading}
                  testID="nrc-input"
                />
                {nrc.length > 0 && nrc.length !== 9 && (
                  <Text style={styles.errorText}>NRC must be 9 digits</Text>
                )}
              </View>
            )}
            {isAdmin && errors.username && (
              <Text style={styles.errorText}>{errors.username}</Text>
            )}

            <View style={styles.inputContainer}>
              <Lock size={20} color="#64748B" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, errors.pin && styles.inputError]}
                placeholder="PIN (4 digits)"
                value={pin}
                onChangeText={handlePinChange}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry={!showPin}
                editable={!isLoading}
                testID="pin-input"
              />
              <TouchableOpacity 
                style={styles.eyeIcon}
                onPress={() => setShowPin(!showPin)}
              >
                {showPin ? (
                  <EyeOff size={20} color="#64748B" />
                ) : (
                  <Eye size={20} color="#64748B" />
                )}
              </TouchableOpacity>
            </View>
            {pin.length > 0 && pin.length !== 4 && (
              <Text style={styles.errorText}>PIN must be 4 digits</Text>
            )}
            {errors.pin && <Text style={styles.errorText}>{errors.pin}</Text>}

            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            {!isAdmin && (
              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                  <Text style={styles.registerLink}>Register</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {isAdmin ? 'Admin access only' : 'Use your registered NRC and PIN'}
            </Text>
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
    flexGrow: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0FDFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.primary,
  },
  form: {
    gap: 16,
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
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  eyeIcon: {
    padding: 4,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 12,
    marginTop: -8,
    marginLeft: 4,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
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
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  registerText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
  registerLink: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 32,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.textMuted,
    fontSize: 13,
  },
});
