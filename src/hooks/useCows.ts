import { useState } from 'react';
import { Cow, Vaccination } from '@/types';

// Sample data for demonstration
const sampleCows: Cow[] = [
  {
    id: '1',
    name: 'Bessie',
    tagNumber: 'A001',
    breed: 'Holstein',
    birthDate: '2022-03-15',
    gender: 'female',
    healthStatus: 'healthy',
    lastCheckup: '2024-01-15',
    vaccinations: [
      {
        id: 'v1',
        name: 'Annual Vaccination',
        date: '2024-01-15',
        nextDue: '2025-01-15',
        completed: true,
        veterinarian: 'Dr. Smith'
      }
    ],
    adoptionStatus: 'available',
    notes: 'Very friendly cow, good milk production'
  },
  {
    id: '2',
    name: 'Thunder',
    tagNumber: 'B002',
    breed: 'Angus',
    birthDate: '2021-08-22',
    gender: 'male',
    healthStatus: 'needs-attention',
    lastCheckup: '2024-01-10',
    vaccinations: [
      {
        id: 'v2',
        name: 'Booster Shot',
        date: '2024-01-10',
        nextDue: '2024-02-10',
        completed: false,
        veterinarian: 'Dr. Johnson'
      }
    ],
    adoptionStatus: 'not-for-adoption',
    notes: 'Minor leg injury, monitoring recovery'
  },
  {
    id: '3',
    name: 'Daisy',
    tagNumber: 'C003',
    breed: 'Jersey',
    birthDate: '2023-05-10',
    gender: 'female',
    healthStatus: 'healthy',
    lastCheckup: '2024-01-20',
    vaccinations: [
      {
        id: 'v3',
        name: 'Routine Vaccination',
        date: '2024-01-20',
        nextDue: '2024-07-20',
        completed: true,
        veterinarian: 'Dr. Brown'
      }
    ],
    adoptionStatus: 'adopted',
    adoptionDetails: {
      adoptedBy: 'Johnson Family Farm',
      adoptionDate: '2024-01-25',
      contact: 'john@johnsonfarm.com',
      adoptionFee: 1200
    },
    notes: 'Excellent temperament, adopted for breeding program'
  }
];

export function useCows() {
  const [cows, setCows] = useState<Cow[]>(sampleCows);

  const addCow = (cow: Omit<Cow, 'id'>) => {
    const newCow: Cow = {
      ...cow,
      id: Date.now().toString()
    };
    setCows(prev => [...prev, newCow]);
  };

  const updateCow = (id: string, updates: Partial<Cow>) => {
    setCows(prev => prev.map(cow => 
      cow.id === id ? { ...cow, ...updates } : cow
    ));
  };

  const addVaccination = (cowId: string, vaccination: Omit<Vaccination, 'id'>) => {
    const newVaccination: Vaccination = {
      ...vaccination,
      id: Date.now().toString()
    };
    setCows(prev => prev.map(cow => 
      cow.id === cowId 
        ? { ...cow, vaccinations: [...cow.vaccinations, newVaccination] }
        : cow
    ));
  };

  const deleteCow = (id: string) => {
    setCows(prev => prev.filter(cow => cow.id !== id));
  };

  return {
    cows,
    addCow,
    updateCow,
    deleteCow,
    addVaccination
  };
}