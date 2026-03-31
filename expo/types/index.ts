export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  nrc: string;
  province: string;
  district: string;
  pin: string;
  role: 'user' | 'admin';
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Institution {
  id: string;
  name: string;
  type: 'university' | 'college' | 'institute';
  province: string;
  district: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  description: string;
  establishedYear?: number;
  accreditation: string;
  logoUrl?: string;
  createdAt: string;
}

export interface Program {
  id: string;
  institutionId: string;
  name: string;
  category: string;
  duration: string;
  tuitionFee: number;
  currency: string;
  description: string;
  requirements: string[];
  intakeMonths: string[];
  applicationDeadline?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  userId: string;
  programId: string;
  institutionId: string;
  status: 'pending' | 'in_review' | 'accepted' | 'rejected';
  documents: ApplicationDocument[];
  notes?: string;
  submittedAt: string;
  updatedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface ApplicationDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface DashboardStats {
  totalUsers: number;
  pendingUsers: number;
  totalInstitutions: number;
  totalPrograms: number;
  totalApplications: number;
  pendingApplications: number;
}
