export interface Doctor {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string; // Using placeholder or logic to select image
  isPremium: boolean;
  voiceId?: string; // For future voice selection
}

export const doctors: Doctor[] = [
  {
    id: 'gen-physician',
    name: 'Dr. Sarah',
    role: 'General Physician',
    description: 'Helps with everyday health questions, colds, and general advice.',
    image: '/doctors/general.jpg',
    isPremium: false,
  },
  {
    id: 'ortho',
    name: 'Dr. Michael',
    role: 'Orthopedic',
    description: 'Helps with bone, joint, and muscle pain.',
    image: '/doctors/ortho.jpg',
    isPremium: false,
  },
  {
    id: 'cardio',
    name: 'Dr. James',
    role: 'Cardiologist',
    description: 'Heart health specialist.',
    image: '/doctors/cardio.jpg',
    isPremium: true,
  },
  {
    id: 'peds',
    name: 'Dr. Emily',
    role: 'Pediatrician',
    description: 'Child health specialist.',
    image: '/doctors/pediatric.jpg',
    isPremium: true,
  },
];
