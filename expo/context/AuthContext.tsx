import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { User, DashboardStats, Application, Institution, Program } from '@/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  users: User[];
  institutions: Institution[];
  programs: Program[];
  applications: Application[];
  login: (nrc: string, pin: string) => Promise<{ success: boolean; message?: string }>;
  adminLogin: (username: string, pin: string) => Promise<{ success: boolean; message?: string }>;
  register: (userData: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  updateProfile: (userId: string, data: Partial<User>) => Promise<void>;
  changePIN: (userId: string, currentPin: string, newPin: string) => Promise<{ success: boolean; message?: string }>;
  addInstitution: (institution: Omit<Institution, 'id' | 'createdAt'>) => Promise<void>;
  deleteInstitution: (id: string) => Promise<void>;
  addProgram: (program: Omit<Program, 'id' | 'createdAt'>) => Promise<void>;
  deleteProgram: (id: string) => Promise<void>;
  submitApplication: (application: Omit<Application, 'id' | 'submittedAt' | 'updatedAt' | 'status'>) => Promise<void>;
  updateApplicationStatus: (id: string, status: Application['status'], notes?: string) => Promise<void>;
  approveUser: (userId: string, approved: boolean) => Promise<void>;
  getDashboardStats: () => DashboardStats;
  getInstitutionPrograms: (institutionId: string) => Program[];
  getUserApplications: (userId: string) => Application[];
  getApplicationsByStatus: (status?: Application['status']) => Application[];
  getPendingUsers: () => User[];
}

const USERS_KEY = 'zec_users';
const INSTITUTIONS_KEY = 'zec_institutions';
const PROGRAMS_KEY = 'zec_programs';
const APPLICATIONS_KEY = 'zec_applications';
const CURRENT_USER_KEY = 'zec_current_user';

export const [AuthProvider, useAuth] = createContextHook<AuthContextType>(() => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    void loadData();
  }, []);

  const loadData = async () => {
    try {
      const [storedUser, storedUsers, storedInstitutions, storedPrograms, storedApplications] = await Promise.all([
        AsyncStorage.getItem(CURRENT_USER_KEY),
        AsyncStorage.getItem(USERS_KEY),
        AsyncStorage.getItem(INSTITUTIONS_KEY),
        AsyncStorage.getItem(PROGRAMS_KEY),
        AsyncStorage.getItem(APPLICATIONS_KEY),
      ]);

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedUsers) setUsers(JSON.parse(storedUsers));
      if (storedInstitutions) setInstitutions(JSON.parse(storedInstitutions));
      if (storedPrograms) setPrograms(JSON.parse(storedPrograms));
      if (storedApplications) setApplications(JSON.parse(storedApplications));

      if (!storedInstitutions) {
        await seedInstitutions();
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const seedInstitutions = async () => {
    const sampleInstitutions: Institution[] = [
      {
        id: '1',
        name: 'University of Zambia',
        type: 'university',
        province: 'Lusaka',
        district: 'Lusaka',
        address: 'Great East Road, Lusaka',
        phone: '211000000',
        email: 'info@unza.zm',
        website: 'www.unza.zm',
        description: 'The largest and oldest public university in Zambia, offering a wide range of undergraduate and postgraduate programs.',
        establishedYear: 1966,
        accreditation: 'Ministry of Higher Education',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Copperbelt University',
        type: 'university',
        province: 'Copperbelt',
        district: 'Kitwe',
        address: 'Jambo Drive, Riverside, Kitwe',
        phone: '212000000',
        email: 'info@cbu.zm',
        website: 'www.cbu.zm',
        description: 'A leading public university in the Copperbelt region, specializing in engineering, business, and health sciences.',
        establishedYear: 1987,
        accreditation: 'Ministry of Higher Education',
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Mulungushi University',
        type: 'university',
        province: 'Central',
        district: 'Kabwe',
        address: 'Great North Road, Kabwe',
        phone: '215000000',
        email: 'info@mu.zm',
        website: 'www.mu.zm',
        description: 'A public university offering quality education in various fields including education, business, and social sciences.',
        establishedYear: 2008,
        accreditation: 'Ministry of Higher Education',
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        name: 'Lusaka Business and Technical College',
        type: 'college',
        province: 'Lusaka',
        district: 'Lusaka',
        address: 'Church Road, Lusaka',
        phone: '211111111',
        email: 'info@lbtc.zm',
        description: 'A private college offering professional courses in business, ICT, and technical fields.',
        establishedYear: 2000,
        accreditation: 'TEVETA',
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        name: 'National Institute of Public Administration',
        type: 'institute',
        province: 'Lusaka',
        district: 'Lusaka',
        address: 'Alick Nkhata Road, Lusaka',
        phone: '211222222',
        email: 'info@nipa.zm',
        website: 'www.nipa.zm',
        description: 'A premier institution for public administration and management training in Zambia.',
        establishedYear: 1963,
        accreditation: 'Ministry of Higher Education',
        createdAt: new Date().toISOString(),
      },
    ];

    const samplePrograms: Program[] = [
      {
        id: '1',
        institutionId: '1',
        name: 'Bachelor of Science in Computer Science',
        category: 'Information Technology',
        duration: '4 years',
        tuitionFee: 25000,
        currency: 'ZMW',
        description: 'A comprehensive program covering programming, databases, networking, and software engineering.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including Mathematics and English', 'At least 2 A-level passes'],
        intakeMonths: ['August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        institutionId: '1',
        name: 'Bachelor of Medicine and Bachelor of Surgery',
        category: 'Medicine & Health Sciences',
        duration: '7 years',
        tuitionFee: 45000,
        currency: 'ZMW',
        description: 'Comprehensive medical training program preparing students for medical practice.',
        requirements: ['Grade 12 Certificate with credits in Biology, Chemistry, Physics, Mathematics, and English', 'At least 3 A-level passes in Biology, Chemistry, and Physics/Mathematics'],
        intakeMonths: ['August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        institutionId: '1',
        name: 'Bachelor of Laws',
        category: 'Law',
        duration: '4 years',
        tuitionFee: 28000,
        currency: 'ZMW',
        description: 'Legal education program preparing students for the legal profession.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including English', 'At least 2 A-level passes'],
        intakeMonths: ['August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        institutionId: '2',
        name: 'Bachelor of Engineering in Electrical Engineering',
        category: 'Engineering',
        duration: '5 years',
        tuitionFee: 27000,
        currency: 'ZMW',
        description: 'Comprehensive electrical engineering program with practical training.',
        requirements: ['Grade 12 Certificate with credits in Mathematics, Physics, Chemistry, and English', 'At least 2 A-level passes including Mathematics and Physics'],
        intakeMonths: ['August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        institutionId: '2',
        name: 'Bachelor of Business Administration',
        category: 'Business & Economics',
        duration: '4 years',
        tuitionFee: 22000,
        currency: 'ZMW',
        description: 'Business management program covering finance, marketing, and entrepreneurship.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including Mathematics and English', 'At least 2 A-level passes'],
        intakeMonths: ['January', 'August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '6',
        institutionId: '3',
        name: 'Bachelor of Education in Secondary Teaching',
        category: 'Education',
        duration: '4 years',
        tuitionFee: 20000,
        currency: 'ZMW',
        description: 'Teacher training program for secondary school educators.',
        requirements: ['Grade 12 Certificate with 5 O-level credits', 'At least 2 A-level passes in teaching subjects'],
        intakeMonths: ['August'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '7',
        institutionId: '4',
        name: 'Diploma in Business Management',
        category: 'Business & Economics',
        duration: '2 years',
        tuitionFee: 12000,
        currency: 'ZMW',
        description: 'Practical business management diploma for aspiring entrepreneurs.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including English and Mathematics'],
        intakeMonths: ['January', 'May', 'September'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '8',
        institutionId: '4',
        name: 'Diploma in Information Technology',
        category: 'Information Technology',
        duration: '2 years',
        tuitionFee: 15000,
        currency: 'ZMW',
        description: 'IT diploma covering programming, networking, and database management.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including Mathematics and English'],
        intakeMonths: ['January', 'May', 'September'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '9',
        institutionId: '5',
        name: 'Diploma in Public Administration',
        category: 'Social Sciences',
        duration: '2 years',
        tuitionFee: 18000,
        currency: 'ZMW',
        description: 'Professional diploma for civil servants and public sector workers.',
        requirements: ['Grade 12 Certificate with 5 O-level credits including English', 'Working in public sector preferred'],
        intakeMonths: ['January', 'August'],
        createdAt: new Date().toISOString(),
      },
    ];

    await AsyncStorage.setItem(INSTITUTIONS_KEY, JSON.stringify(sampleInstitutions));
    await AsyncStorage.setItem(PROGRAMS_KEY, JSON.stringify(samplePrograms));
    setInstitutions(sampleInstitutions);
    setPrograms(samplePrograms);
  };

  const login = useCallback(async (nrc: string, pin: string): Promise<{ success: boolean; message?: string }> => {
    const foundUser = users.find(u => u.nrc === nrc && u.pin === pin);
    if (!foundUser) {
      return { success: false, message: 'Invalid NRC or PIN' };
    }
    if (foundUser.status === 'pending') {
      return { success: false, message: 'Your account is pending approval' };
    }
    if (foundUser.status === 'rejected') {
      return { success: false, message: 'Your account has been rejected' };
    }
    setUser(foundUser);
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
    return { success: true };
  }, [users]);

  const adminLogin = useCallback(async (username: string, pin: string): Promise<{ success: boolean; message?: string }> => {
    if (username === 'admin' && pin === '8888') {
      const adminUser: User = {
        id: 'admin',
        fullName: 'System Administrator',
        phone: '000000000',
        email: 'admin@zec.zm',
        nrc: '000000000',
        province: 'Lusaka',
        district: 'Lusaka',
        pin: '8888',
        role: 'admin',
        status: 'approved',
        createdAt: new Date().toISOString(),
      };
      setUser(adminUser);
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(adminUser));
      return { success: true };
    }
    return { success: false, message: 'Invalid admin credentials' };
  }, []);

  const register = useCallback(async (userData: Omit<User, 'id' | 'role' | 'status' | 'createdAt'>): Promise<{ success: boolean; message?: string }> => {
    const existingUser = users.find(u => u.nrc === userData.nrc);
    if (existingUser) {
      return { success: false, message: 'User with this NRC already exists' };
    }
    
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      role: 'user',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    return { success: true, message: 'Registration successful. Awaiting approval.' };
  }, [users]);

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  }, []);

  const updateProfile = useCallback(async (userId: string, data: Partial<User>) => {
    const updatedUsers = users.map(u => u.id === userId ? { ...u, ...data } : u);
    setUsers(updatedUsers);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    if (user && user.id === userId) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
    }
  }, [users, user]);

  const changePIN = useCallback(async (userId: string, currentPin: string, newPin: string): Promise<{ success: boolean; message?: string }> => {
    const foundUser = users.find(u => u.id === userId);
    if (!foundUser || foundUser.pin !== currentPin) {
      return { success: false, message: 'Current PIN is incorrect' };
    }
    await updateProfile(userId, { pin: newPin });
    return { success: true };
  }, [users, updateProfile]);

  const addInstitution = useCallback(async (institution: Omit<Institution, 'id' | 'createdAt'>) => {
    const newInstitution: Institution = {
      ...institution,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updatedInstitutions = [...institutions, newInstitution];
    setInstitutions(updatedInstitutions);
    await AsyncStorage.setItem(INSTITUTIONS_KEY, JSON.stringify(updatedInstitutions));
  }, [institutions]);

  const deleteInstitution = useCallback(async (id: string) => {
    const updatedInstitutions = institutions.filter(i => i.id !== id);
    setInstitutions(updatedInstitutions);
    await AsyncStorage.setItem(INSTITUTIONS_KEY, JSON.stringify(updatedInstitutions));
  }, [institutions]);

  const addProgram = useCallback(async (program: Omit<Program, 'id' | 'createdAt'>) => {
    const newProgram: Program = {
      ...program,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updatedPrograms = [...programs, newProgram];
    setPrograms(updatedPrograms);
    await AsyncStorage.setItem(PROGRAMS_KEY, JSON.stringify(updatedPrograms));
  }, [programs]);

  const deleteProgram = useCallback(async (id: string) => {
    const updatedPrograms = programs.filter(p => p.id !== id);
    setPrograms(updatedPrograms);
    await AsyncStorage.setItem(PROGRAMS_KEY, JSON.stringify(updatedPrograms));
  }, [programs]);

  const submitApplication = useCallback(async (application: Omit<Application, 'id' | 'submittedAt' | 'updatedAt' | 'status'>) => {
    const newApplication: Application = {
      ...application,
      id: Date.now().toString(),
      status: 'pending',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedApplications = [...applications, newApplication];
    setApplications(updatedApplications);
    await AsyncStorage.setItem(APPLICATIONS_KEY, JSON.stringify(updatedApplications));
  }, [applications]);

  const updateApplicationStatus = useCallback(async (id: string, status: Application['status'], notes?: string) => {
    const updatedApplications = applications.map(a => 
      a.id === id ? { ...a, status, notes: notes || a.notes, reviewedAt: new Date().toISOString() } : a
    );
    setApplications(updatedApplications);
    await AsyncStorage.setItem(APPLICATIONS_KEY, JSON.stringify(updatedApplications));
  }, [applications]);

  const approveUser = useCallback(async (userId: string, approved: boolean) => {
    await updateProfile(userId, { status: approved ? 'approved' : 'rejected' });
  }, [updateProfile]);

  const getDashboardStats = useCallback((): DashboardStats => {
    return {
      totalUsers: users.length,
      pendingUsers: users.filter(u => u.status === 'pending').length,
      totalInstitutions: institutions.length,
      totalPrograms: programs.length,
      totalApplications: applications.length,
      pendingApplications: applications.filter(a => a.status === 'pending').length,
    };
  }, [users, institutions, programs, applications]);

  const getInstitutionPrograms = useCallback((institutionId: string) => {
    return programs.filter(p => p.institutionId === institutionId);
  }, [programs]);

  const getUserApplications = useCallback((userId: string) => {
    return applications.filter(a => a.userId === userId);
  }, [applications]);

  const getApplicationsByStatus = useCallback((status?: Application['status']) => {
    if (!status) return applications;
    return applications.filter(a => a.status === status);
  }, [applications]);

  const getPendingUsers = useCallback(() => {
    return users.filter(u => u.status === 'pending');
  }, [users]);

  const contextValue = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated: !!user,
    users,
    institutions,
    programs,
    applications,
    login,
    adminLogin,
    register,
    logout,
    updateProfile,
    changePIN,
    addInstitution,
    deleteInstitution,
    addProgram,
    deleteProgram,
    submitApplication,
    updateApplicationStatus,
    approveUser,
    getDashboardStats,
    getInstitutionPrograms,
    getUserApplications,
    getApplicationsByStatus,
    getPendingUsers,
  }), [
    user, isLoading, users, institutions, programs, applications,
    login, adminLogin, register, logout, updateProfile, changePIN,
    addInstitution, deleteInstitution, addProgram, deleteProgram,
    submitApplication, updateApplicationStatus, approveUser,
    getDashboardStats, getInstitutionPrograms, getUserApplications,
    getApplicationsByStatus, getPendingUsers,
  ]);

  return contextValue;
});
