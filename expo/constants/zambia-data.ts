export const provinces = [
  'Central',
  'Copperbelt',
  'Eastern',
  'Luapula',
  'Lusaka',
  'Muchinga',
  'Northern',
  'North-Western',
  'Southern',
  'Western',
] as const;

export type Province = typeof provinces[number];

export const districtsByProvince: Record<Province, string[]> = {
  'Central': [
    'Chibombo', 'Chisamba', 'Chitambo', 'Kabwe', 'Kapiri Mposhi', 
    'Luano', 'Mkushi', 'Mumbwa', 'Ngabwe', 'Serenje'
  ],
  'Copperbelt': [
    'Chililabombwe', 'Chingola', 'Kalulushi', 'Kitwe', 'Luanshya',
    'Lufwanyama', 'Masaiti', 'Mpongwe', 'Mufulira', 'Ndola'
  ],
  'Eastern': [
    'Chadiza', 'Chama', 'Chipata', 'Katete', 'Lundazi',
    'Mambwe', 'Nyimba', 'Petauke', 'Sinda', 'Vubwi'
  ],
  'Luapula': [
    'Chembe', 'Chiengi', 'Kawambwa', 'Lunga', 'Mansa',
    'Milenge', 'Mwansabombwe', 'Mwense', 'Nchelenge', 'Samfya'
  ],
  'Lusaka': [
    'Chilanga', 'Chongwe', 'Kafue', 'Luangwa', 'Lusaka',
    'Rufunsa', 'Shibuyunji'
  ],
  'Muchinga': [
    'Chama', 'Chinsali', 'Isoka', 'Kanchibiya', 'Lavushimanda',
    'Mafinga', 'Mpika', 'Nakonde', 'Shiwang\'andu'
  ],
  'Northern': [
    'Chilubi', 'Kaputa', 'Kasama', 'Lunte', 'Lupososhi',
    'Luwingu', 'Mbala', 'Mpulungu', 'Mporokoso', 'Nsama', 'Senga'
  ],
  'North-Western': [
    'Chavuma', 'Ikelenge', 'Kabompo', 'Kasempa', 'Kalumbila',
    'Manyinga', 'Mufumbwe', 'Mwinilunga', 'Solwezi', 'Zambezi'
  ],
  'Southern': [
    'Chikankata', 'Choma', 'Gwembe', 'Itezhi-tezhi', 'Kafue',
    'Kalomo', 'Kazungula', 'Livingstone', 'Mazabuka', 'Monze',
    'Namwala', 'Pemba', 'Siavonga', 'Sinazongwe', 'Zimba'
  ],
  'Western': [
    'Kalabo', 'Kaoma', 'Limulunga', 'Luampa', 'Lukulu',
    'Mitete', 'Mongu', 'Mulobezi', 'Mwandi', 'Nalolo',
    'Nkeyema', 'Senanga', 'Sesheke', 'Shang\'ombo', 'Sikongo'
  ],
};

export const institutionTypes = [
  { id: 'university', name: 'University', icon: 'graduation-cap' },
  { id: 'college', name: 'College', icon: 'school' },
  { id: 'institute', name: 'Institute', icon: 'building-2' },
] as const;

export const programCategories = [
  'Engineering',
  'Medicine & Health Sciences',
  'Business & Economics',
  'Education',
  'Law',
  'Agriculture',
  'Natural Sciences',
  'Social Sciences',
  'Arts & Humanities',
  'Information Technology',
  'Nursing',
  'Vocational Training',
] as const;

export type ProgramCategory = typeof programCategories[number];

export const applicationStatuses = [
  { id: 'pending', name: 'Pending', color: '#F59E0B' },
  { id: 'in_review', name: 'In Review', color: '#3B82F6' },
  { id: 'accepted', name: 'Accepted', color: '#22C55E' },
  { id: 'rejected', name: 'Rejected', color: '#EF4444' },
] as const;

export type ApplicationStatus = typeof applicationStatuses[number]['id'];

export const userStatuses = [
  { id: 'pending', name: 'Pending Approval', color: '#F59E0B' },
  { id: 'approved', name: 'Approved', color: '#22C55E' },
  { id: 'rejected', name: 'Rejected', color: '#EF4444' },
] as const;

export type UserStatus = typeof userStatuses[number]['id'];
