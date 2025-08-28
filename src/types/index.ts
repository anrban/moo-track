export interface Cow {
  id: string;
  name: string;
  tagNumber: string;
  breed: string;
  birthDate: string;
  gender: 'male' | 'female';
  healthStatus: 'healthy' | 'sick' | 'needs-attention';
  lastCheckup: string;
  vaccinations: Vaccination[];
  adoptionStatus: 'available' | 'adopted' | 'not-for-adoption';
  adoptionDetails?: AdoptionDetails;
  notes: string;
  isPregnant?: boolean;
  expectedCalvingDate?: string;
  pregnancyNotes?: string;
}

export interface Vaccination {
  id: string;
  name: string;
  date: string;
  nextDue: string;
  completed: boolean;
  veterinarian: string;
}

export interface AdoptionDetails {
  adoptedBy?: string;
  adoptionDate?: string;
  contact?: string;
  adoptionFee?: number;
}

export type Language = 'en' | 'hi' | 'bn' | 'kn' | 'ta' | 'te' | 'mr' | 'gu' | 'pa' | 'ur' | 'es' | 'pt' | 'fr' | 'de' | 'nl' | 'ru' | 'zh' | 'ar' | 'tr';

export interface AppState {
  language: Language;
  cows: Cow[];
}