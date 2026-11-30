import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity,
  Users,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Shield,
  TrendingUp,
  UserCheck,
  Smartphone,
  LayoutDashboard,
  Stethoscope,
  Info,
  ChevronRight,
  Edit3,
  Save,
  Trash2,
  BarChart3,
  HeartPulse,
  Building2,
  RefreshCw,
  Check,
  Lock,
  Unlock,
  Download,
  Sliders,
  UserPlus,
  X,
  Share2,
  Cloud,
  CloudOff
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

// ============================================================================
// DONNÉES SCIENTIFIQUES : ÉCHELLE CR-10 DE BORG MODIFIÉE PAR FOSTER (SESSION-RPE)
// ============================================================================
const BORG_CR10_SCALE = [
  {
    value: 0,
    label: 'Repos',
    sublabel: 'Aucun effort',
    color: 'bg-slate-100 border-slate-300 text-slate-800',
    activeColor: 'bg-slate-600 border-slate-700 text-white',
    badgeColor: 'bg-slate-200 text-slate-800'
  },
  {
    value: 1,
    label: 'Très, très facile',
    sublabel: 'Effort quasi imperceptible',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    activeColor: 'bg-emerald-500 border-emerald-600 text-white',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  {
    value: 2,
    label: 'Facile',
    sublabel: 'Récupération / Aisance totale',
    color: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    activeColor: 'bg-emerald-600 border-emerald-700 text-white',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  {
    value: 3,
    label: 'Modéré',
    sublabel: 'Effort confortable, respiration contrôlée',
    color: 'bg-teal-50 border-teal-300 text-teal-900',
    activeColor: 'bg-teal-600 border-teal-700 text-white',
    badgeColor: 'bg-teal-100 text-teal-800'
  },
  {
    value: 4,
    label: 'Un peu difficile',
    sublabel: 'Début de sollicitation musculaire/cardio',
    color: 'bg-lime-50 border-lime-300 text-lime-900',
    activeColor: 'bg-lime-600 border-lime-700 text-white',
    badgeColor: 'bg-lime-100 text-lime-800'
  },
  {
    value: 5,
    label: 'Difficile',
    sublabel: 'Effort soutenu, travail aérobie/technique',
    color: 'bg-amber-50 border-amber-300 text-amber-900',
    activeColor: 'bg-amber-500 border-amber-600 text-white',
    badgeColor: 'bg-amber-100 text-amber-800'
  },
  {
    value: 6,
    label: 'Difficile +',
    sublabel: 'Intermédiaire supérieur',
    color: 'bg-amber-100 border-amber-400 text-amber-950',
    activeColor: 'bg-amber-600 border-amber-700 text-white',
    badgeColor: 'bg-amber-200 text-amber-900'
  },
  {
    value: 7,
    label: 'Très difficile',
    sublabel: 'Haute intensité, fatigue marquée',
    color: 'bg-orange-50 border-orange-300 text-orange-950',
    activeColor: 'bg-orange-600 border-orange-700 text-white',
    badgeColor: 'bg-orange-100 text-orange-800'
  },
  {
    value: 8,
    label: 'Très difficile +',
    sublabel: 'Intermédiaire très haute intensité',
    color: 'bg-orange-100 border-orange-400 text-orange-950',
    activeColor: 'bg-orange-700 border-orange-800 text-white',
    badgeColor: 'bg-orange-200 text-orange-900'
  },
  {
    value: 9,
    label: 'Très, très difficile',
    sublabel: 'Quasi-maximal, proche de la limite',
    color: 'bg-red-50 border-red-300 text-red-950',
    activeColor: 'bg-red-600 border-red-700 text-white',
    badgeColor: 'bg-red-100 text-red-800'
  },
  {
    value: 10,
    label: 'Maximal',
    sublabel: 'Effort extrême / Épuisement total',
    color: 'bg-rose-100 border-rose-400 text-rose-950',
    activeColor: 'bg-rose-700 border-rose-800 text-white',
    badgeColor: 'bg-rose-200 text-rose-900'
  }
];

const ANATOMICAL_ZONES = [
  'Ischio-jambiers',
  'Quadriceps',
  'Adducteurs',
  'Mollet / Tendon d’Achille',
  'Cheville',
  'Genou',
  'Pubalgie / Bassin / Hanche',
  'Dos / Lombaires',
  'Haut du corps / Épaule',
  'Autre'
];

// ============================================================================
// DONNÉES INITIALES EXACTES : FC BONDUES - U18 R1 (ISSUES DU CLASSEUR EXCEL)
// ============================================================================
const INITIAL_DATA = {
  clubs: [
    {
      id: 'fc-bondues',
      name: 'FC Bondues',
      city: 'Bondues (Hauts-de-France)',
      primaryColor: '#047857',
      categories: ['U18 R1', 'U17 R1', 'U16 R1', 'Seniors R1']
    },
    {
      id: 'club-demo-2',
      name: 'Club Amateur Partenaire (Démo)',
      city: 'Hauts-de-France',
      primaryColor: '#0f766e',
      categories: ['U18 R2', 'Seniors R2']
    }
  ],
  players: [
    { id: 'p_1', clubId: 'fc-bondues', category: 'U18 R1', number: 1, firstName: 'Maxime', lastName: 'DELOBEL', position: 'Gardien', medicalStatus: 'Apte', chronicLoadAvg: 850 },
    { id: 'p_2', clubId: 'fc-bondues', category: 'U18 R1', number: 2, firstName: 'Augustin', lastName: 'BRUYERE', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 1150 },
    { id: 'p_3', clubId: 'fc-bondues', category: 'U18 R1', number: 3, firstName: 'Ibrahim', lastName: 'BARRY', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 800 },
    { id: 'p_4', clubId: 'fc-bondues', category: 'U18 R1', number: 4, firstName: 'Louka', lastName: 'FRANCOIS', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 1450 },
    { id: 'p_5', clubId: 'fc-bondues', category: 'U18 R1', number: 5, firstName: 'Raphael', lastName: 'BADUNBELE', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 950 },
    { id: 'p_6', clubId: 'fc-bondues', category: 'U18 R1', number: 6, firstName: 'Gabriel', lastName: 'LUYEYE', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 800 },
    { id: 'p_7', clubId: 'fc-bondues', category: 'U18 R1', number: 7, firstName: 'Jules', lastName: 'ACHIBA', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1050 },
    { id: 'p_8', clubId: 'fc-bondues', category: 'U18 R1', number: 8, firstName: 'Nolan', lastName: 'CHANG', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1350 },
    { id: 'p_9', clubId: 'fc-bondues', category: 'U18 R1', number: 9, firstName: 'Taylor', lastName: 'MBISSI', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 1100 },
    { id: 'p_10', clubId: 'fc-bondues', category: 'U18 R1', number: 10, firstName: 'Axel', lastName: 'LECLERCQ', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1320 },
    { id: 'p_11', clubId: 'fc-bondues', category: 'U18 R1', number: 11, firstName: 'Enzo', lastName: 'MANENO', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 900 },
    { id: 'p_12', clubId: 'fc-bondues', category: 'U18 R1', number: 12, firstName: 'Hugo', lastName: 'ACHIBA', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 850 },
    { id: 'p_13', clubId: 'fc-bondues', category: 'U18 R1', number: 13, firstName: 'Chriss', lastName: 'MBADINGA', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 950 },
    { id: 'p_14', clubId: 'fc-bondues', category: 'U18 R1', number: 14, firstName: 'Clement', lastName: 'COUGNENC', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1000 },
    { id: 'p_15', clubId: 'fc-bondues', category: 'U18 R1', number: 15, firstName: 'Arthur', lastName: 'COURBO', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 1250 },
    { id: 'p_16', clubId: 'fc-bondues', category: 'U18 R1', number: 16, firstName: 'Eymen', lastName: 'CAVDARLI', position: 'Gardien', medicalStatus: 'Apte', chronicLoadAvg: 1280 },
    { id: 'p_17', clubId: 'fc-bondues', category: 'U18 R1', number: 17, firstName: 'Matthieu', lastName: 'FLAMEZ', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 850 },
    { id: 'p_18', clubId: 'fc-bondues', category: 'U18 R1', number: 18, firstName: 'Yohann', lastName: 'KOUAME', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 850 },
    { id: 'p_19', clubId: 'fc-bondues', category: 'U18 R1', number: 19, firstName: 'Jordan', lastName: 'RAMADE', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1050 },
    { id: 'p_20', clubId: 'fc-bondues', category: 'U18 R1', number: 20, firstName: 'Rayan', lastName: 'SADOUNE', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 950 },
    { id: 'p_21', clubId: 'fc-bondues', category: 'U18 R1', number: 21, firstName: 'Thomas', lastName: 'DE CAESTECKER', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1350 },
    { id: 'p_22', clubId: 'fc-bondues', category: 'U18 R1', number: 22, firstName: 'Luka', lastName: 'OLIVEIRA', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 1400 },
    { id: 'p_23', clubId: 'fc-bondues', category: 'U18 R1', number: 23, firstName: 'Morgan', lastName: 'BASTO', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 900 },
    { id: 'p_24', clubId: 'fc-bondues', category: 'U18 R1', number: 24, firstName: 'Hamza', lastName: 'MEGRI', position: 'Attaquant', medicalStatus: 'Apte', chronicLoadAvg: 1150 },
    { id: 'p_25', clubId: 'fc-bondues', category: 'U18 R1', number: 25, firstName: 'Younes', lastName: 'HSSIKOUR', position: 'Milieu', medicalStatus: 'Apte', chronicLoadAvg: 1100 },
    { id: 'p_26', clubId: 'fc-bondues', category: 'U18 R1', number: 26, firstName: 'Gabriel', lastName: 'DUBOIS', position: 'Défenseur', medicalStatus: 'Apte', chronicLoadAvg: 1250 }
  ],
  sessions: [
    {
      id: 's_01_09',
      clubId: 'fc-bondues',
      category: 'U18 R1',
      weekNumber: 1,
      dayLabel: 'Mardi 01/09',
      title: 'Mardi 01/09 - Entraînement',
      theme: 'Séance terrain (55 min effectives / 90 min)',
      type: 'training',
      date: '2026-09-01',
      totalDuration: 90,
      effectiveDuration: 55
    },
    {
      id: 's_04_09',
      clubId: 'fc-bondues',
      category: 'U18 R1',
      weekNumber: 1,
      dayLabel: 'Vendredi 04/09',
      title: 'Vendredi 04/09 - Entraînement',
      theme: 'Préparation match (63 min effectives / 90 min)',
      type: 'training',
      date: '2026-09-04',
      totalDuration: 90,
      effectiveDuration: 63
    },
    {
      id: 's_06_09',
      clubId: 'fc-bondues',
      category: 'U18 R1',
      weekNumber: 1,
      dayLabel: 'Dimanche 06/09',
      title: 'Dimanche 06/09 - Match',
      theme: 'Compétition officielle U18 R1',
      type: 'match',
      date: '2026-09-06',
      totalDuration: 90,
      effectiveDuration: 90
    },
    {
      id: 's_11_09',
      clubId: 'fc-bondues',
      category: 'U18 R1',
      weekNumber: 2,
      dayLabel: 'Vendredi 11/09',
      title: 'Vendredi 11/09 - Entraînement',
      theme: 'Séance terrain (73 min effectives / 90 min)',
      type: 'training',
      date: '2026-09-11',
      totalDuration: 90,
      effectiveDuration: 73
    },
    {
      id: 's_15_09',
      clubId: 'fc-bondues',
      category: 'U18 R1',
      weekNumber: 3,
      dayLabel: 'Mardi 15/09',
      title: 'Mardi 15/09 - Entraînement',
      theme: 'Séance terrain (70 min effectives / 90 min)',
      type: 'training',
      date: '2026-09-15',
      totalDuration: 90,
      effectiveDuration: 70
    }
  ],
  entries: [
    // SÉANCE 1 : Mardi 01/09 (Durée effective : 55 min)
    { id: 'e_1_1', sessionId: 's_01_09', playerId: 'p_1', rpe: 1, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:45' },
    { id: 'e_1_2', sessionId: 's_01_09', playerId: 'p_2', rpe: 2, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:46' },
    { id: 'e_1_3', sessionId: 's_01_09', playerId: 'p_3', rpe: 1, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:47' },
    { id: 'e_1_4', sessionId: 's_01_09', playerId: 'p_4', rpe: 7, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:48' },
    { id: 'e_1_7', sessionId: 's_01_09', playerId: 'p_7', rpe: 4, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:49' },
    { id: 'e_1_8', sessionId: 's_01_09', playerId: 'p_8', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:50' },
    { id: 'e_1_9', sessionId: 's_01_09', playerId: 'p_9', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:51' },
    { id: 'e_1_10', sessionId: 's_01_09', playerId: 'p_10', rpe: 6, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:52' },
    { id: 'e_1_11', sessionId: 's_01_09', playerId: 'p_11', rpe: 6, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:53' },
    { id: 'e_1_13', sessionId: 's_01_09', playerId: 'p_13', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:54' },
    { id: 'e_1_14', sessionId: 's_01_09', playerId: 'p_14', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:55' },
    { id: 'e_1_15', sessionId: 's_01_09', playerId: 'p_15', rpe: 6, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:56' },
    { id: 'e_1_16', sessionId: 's_01_09', playerId: 'p_16', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:57' },
    { id: 'e_1_18', sessionId: 's_01_09', playerId: 'p_18', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:58' },
    { id: 'e_1_19', sessionId: 's_01_09', playerId: 'p_19', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 20:59' },
    { id: 'e_1_20', sessionId: 's_01_09', playerId: 'p_20', rpe: 6, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:00' },
    { id: 'e_1_21', sessionId: 's_01_09', playerId: 'p_21', rpe: 7, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:01' },
    { id: 'e_1_22', sessionId: 's_01_09', playerId: 'p_22', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:02' },
    { id: 'e_1_24', sessionId: 's_01_09', playerId: 'p_24', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:03' },
    { id: 'e_1_25', sessionId: 's_01_09', playerId: 'p_25', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:04' },
    { id: 'e_1_26', sessionId: 's_01_09', playerId: 'p_26', rpe: 5, duration: 55, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '01/09 21:05' },

    // SÉANCE 2 : Vendredi 04/09 (Durée effective : 63 min)
    { id: 'e_2_2', sessionId: 's_04_09', playerId: 'p_2', rpe: 3, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:40' },
    { id: 'e_2_4', sessionId: 's_04_09', playerId: 'p_4', rpe: 5, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:41' },
    { id: 'e_2_5', sessionId: 's_04_09', playerId: 'p_5', rpe: 6, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:42' },
    { id: 'e_2_7', sessionId: 's_04_09', playerId: 'p_7', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:43' },
    { id: 'e_2_8', sessionId: 's_04_09', playerId: 'p_8', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:44' },
    { id: 'e_2_9', sessionId: 's_04_09', playerId: 'p_9', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:45' },
    { id: 'e_2_10', sessionId: 's_04_09', playerId: 'p_10', rpe: 8, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:46' },
    { id: 'e_2_11', sessionId: 's_04_09', playerId: 'p_11', rpe: 3, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:47' },
    { id: 'e_2_12', sessionId: 's_04_09', playerId: 'p_12', rpe: 5, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:48' },
    { id: 'e_2_13', sessionId: 's_04_09', playerId: 'p_13', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:49' },
    { id: 'e_2_14', sessionId: 's_04_09', playerId: 'p_14', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:50' },
    { id: 'e_2_16', sessionId: 's_04_09', playerId: 'p_16', rpe: 3, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:51' },
    { id: 'e_2_19', sessionId: 's_04_09', playerId: 'p_19', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:52' },
    { id: 'e_2_20', sessionId: 's_04_09', playerId: 'p_20', rpe: 3, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:53' },
    { id: 'e_2_21', sessionId: 's_04_09', playerId: 'p_21', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:54' },
    { id: 'e_2_22', sessionId: 's_04_09', playerId: 'p_22', rpe: 7, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:55' },
    { id: 'e_2_23', sessionId: 's_04_09', playerId: 'p_23', rpe: 5, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:56' },
    { id: 'e_2_24', sessionId: 's_04_09', playerId: 'p_24', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:57' },
    { id: 'e_2_25', sessionId: 's_04_09', playerId: 'p_25', rpe: 4, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:58' },
    { id: 'e_2_26', sessionId: 's_04_09', playerId: 'p_26', rpe: 3, duration: 63, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '04/09 20:59' },

    // SÉANCE 3 : Dimanche 06/09 - Match (Temps de jeu individuel & RPE)
    { id: 'e_3_2', sessionId: 's_06_09', playerId: 'p_2', rpe: 6, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:15' },
    { id: 'e_3_4', sessionId: 's_06_09', playerId: 'p_4', rpe: 8, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:16' },
    { id: 'e_3_7', sessionId: 's_06_09', playerId: 'p_7', rpe: 2, duration: 20, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:17' },
    { id: 'e_3_8', sessionId: 's_06_09', playerId: 'p_8', rpe: 7, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:18' },
    { id: 'e_3_9', sessionId: 's_06_09', playerId: 'p_9', rpe: 7, duration: 75, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:19' },
    { id: 'e_3_10', sessionId: 's_06_09', playerId: 'p_10', rpe: 8, duration: 45, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:20' },
    { id: 'e_3_15', sessionId: 's_06_09', playerId: 'p_15', rpe: 8, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:21' },
    { id: 'e_3_16', sessionId: 's_06_09', playerId: 'p_16', rpe: 8, duration: 70, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:22' },
    { id: 'e_3_19', sessionId: 's_06_09', playerId: 'p_19', rpe: 6, duration: 45, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:23' },
    { id: 'e_3_21', sessionId: 's_06_09', playerId: 'p_21', rpe: 8, duration: 80, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:24' },
    { id: 'e_3_22', sessionId: 's_06_09', playerId: 'p_22', rpe: 7, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:25' },
    { id: 'e_3_24', sessionId: 's_06_09', playerId: 'p_24', rpe: 6, duration: 60, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:26' },
    { id: 'e_3_25', sessionId: 's_06_09', playerId: 'p_25', rpe: 6, duration: 70, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:27' },
    { id: 'e_3_26', sessionId: 's_06_09', playerId: 'p_26', rpe: 6, duration: 90, isCustomDuration: true, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '06/09 17:28' },

    // SÉANCE 4 : Vendredi 11/09 (Durée effective : 73 min)
    { id: 'e_4_2', sessionId: 's_11_09', playerId: 'p_2', rpe: 4, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:45' },
    { id: 'e_4_4', sessionId: 's_11_09', playerId: 'p_4', rpe: 7, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:46' },
    { id: 'e_4_5', sessionId: 's_11_09', playerId: 'p_5', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:47' },
    { id: 'e_4_6', sessionId: 's_11_09', playerId: 'p_6', rpe: 4, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:48' },
    { id: 'e_4_7', sessionId: 's_11_09', playerId: 'p_7', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:49' },
    { id: 'e_4_8', sessionId: 's_11_09', playerId: 'p_8', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:50' },
    { id: 'e_4_10', sessionId: 's_11_09', playerId: 'p_10', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:51' },
    { id: 'e_4_11', sessionId: 's_11_09', playerId: 'p_11', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:52' },
    { id: 'e_4_13', sessionId: 's_11_09', playerId: 'p_13', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:53' },
    { id: 'e_4_14', sessionId: 's_11_09', playerId: 'p_14', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:54' },
    { id: 'e_4_15', sessionId: 's_11_09', playerId: 'p_15', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:55' },
    { id: 'e_4_16', sessionId: 's_11_09', playerId: 'p_16', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:56' },
    { id: 'e_4_18', sessionId: 's_11_09', playerId: 'p_18', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:57' },
    { id: 'e_4_20', sessionId: 's_11_09', playerId: 'p_20', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:58' },
    { id: 'e_4_21', sessionId: 's_11_09', playerId: 'p_21', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 20:59' },
    { id: 'e_4_22', sessionId: 's_11_09', playerId: 'p_22', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 21:00' },
    { id: 'e_4_23', sessionId: 's_11_09', playerId: 'p_23', rpe: 6, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 21:01' },
    { id: 'e_4_24', sessionId: 's_11_09', playerId: 'p_24', rpe: 4, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 21:02' },
    { id: 'e_4_26', sessionId: 's_11_09', playerId: 'p_26', rpe: 5, duration: 73, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '11/09 21:03' },

    // SÉANCE 5 : Mardi 15/09 (Durée effective : 70 min)
    { id: 'e_5_2', sessionId: 's_15_09', playerId: 'p_2', rpe: 3, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:45' },
    { id: 'e_5_3', sessionId: 's_15_09', playerId: 'p_3', rpe: 3, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:46' },
    { id: 'e_5_4', sessionId: 's_15_09', playerId: 'p_4', rpe: 7, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:47' },
    { id: 'e_5_5', sessionId: 's_15_09', playerId: 'p_5', rpe: 5, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:48' },
    { id: 'e_5_6', sessionId: 's_15_09', playerId: 'p_6', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:49' },
    { id: 'e_5_8', sessionId: 's_15_09', playerId: 'p_8', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:50' },
    { id: 'e_5_10', sessionId: 's_15_09', playerId: 'p_10', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:51' },
    { id: 'e_5_12', sessionId: 's_15_09', playerId: 'p_12', rpe: 5, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:52' },
    { id: 'e_5_13', sessionId: 's_15_09', playerId: 'p_13', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:53' },
    { id: 'e_5_14', sessionId: 's_15_09', playerId: 'p_14', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:54' },
    { id: 'e_5_15', sessionId: 's_15_09', playerId: 'p_15', rpe: 3, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:55' },
    { id: 'e_5_20', sessionId: 's_15_09', playerId: 'p_20', rpe: 5, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:56' },
    { id: 'e_5_21', sessionId: 's_15_09', playerId: 'p_21', rpe: 3, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:57' },
    { id: 'e_5_25', sessionId: 's_15_09', playerId: 'p_25', rpe: 4, duration: 70, isCustomDuration: false, painStatus: 'ras', painZone: '', painLevel: 0, timestamp: '15/09 20:58' }
  ],
  injuries: []
};

const STORAGE_KEY = 'fc_bondues_ams_v2_excel';

// ============================================================================
// CONNEXION BASE DE DONNÉES CLOUD (SUPABASE REST API) AVEC FALLBACK LOCAL
// ============================================================================
const getEnvVar = (key) => {
  try {
    return (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) || '';
  } catch {
    return '';
  }
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL').replace(/\/$/, '');
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY');
const isCloudConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const CLOUD_ROW_ID = 'fc_bondues_ams_prod';

const cloudFetchRow = async () => {
  const res = await fetch(
    `${supabaseUrl}/rest/v1/ams_state?id=eq.${encodeURIComponent(CLOUD_ROW_ID)}&select=data,updated_at`,
    {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        Accept: 'application/json'
      }
    }
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rows = await res.json();
  return rows && rows.length > 0 ? rows[0] : null;
};

const cloudUpsertRow = async (payloadData) => {
  const res = await fetch(`${supabaseUrl}/rest/v1/ams_state`, {
    method: 'POST',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify({
      id: CLOUD_ROW_ID,
      data: payloadData,
      updated_at: new Date().toISOString()
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
};

// ============================================================================
// COMPOSANT PRINCIPAL : APPLICATION AMS
// ============================================================================
export default function App() {
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Erreur lecture localStorage:', e);
    }
    return INITIAL_DATA;
  });

  const [syncStatus, setSyncStatus] = useState(isCloudConfigured ? 'syncing' : 'local');
  const isRemoteUpdateRef = React.useRef(false);
  const lastRemoteUpdatedAtRef = React.useRef('');

  useEffect(() => {
    if (!isCloudConfigured) return;

    let isMounted = true;

    const loadFromCloud = async (isInitial = false) => {
      try {
        if (isInitial) setSyncStatus('syncing');
        const row = await cloudFetchRow();

        if (row && row.data && isMounted) {
          if (row.updated_at !== lastRemoteUpdatedAtRef.current) {
            lastRemoteUpdatedAtRef.current = row.updated_at || '';
            isRemoteUpdateRef.current = true;
            setAppData(row.data);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(row.data));
          }
        } else if (!row && isInitial && isMounted) {
          await cloudUpsertRow(appData);
        }
        if (isMounted) setSyncStatus('connected');
      } catch (err) {
        console.error('Erreur connexion Supabase:', err);
        if (isMounted) setSyncStatus('error');
      }
    };

    loadFromCloud(true);

    const intervalId = setInterval(() => {
      loadFromCloud(false);
    }, 5000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch (e) {
      console.error('Erreur sauvegarde localStorage:', e);
    }

    if (!isCloudConfigured) return;
    if (isRemoteUpdateRef.current) {
      isRemoteUpdateRef.current = false;
      return;
    }

    const pushToCloud = async () => {
      try {
        setSyncStatus('syncing');
        await cloudUpsertRow(appData);
        setSyncStatus('connected');
      } catch (err) {
        console.error('Erreur écriture Supabase:', err);
        setSyncStatus('error');
      }
    };

    pushToCloud();
  }, [appData]);

  const [selectedClubId, setSelectedClubId] = useState('fc-bondues');
  const [selectedCategory, setSelectedCategory] = useState('U18 R1');

  const isPlayerLinkLocked = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') === 'joueur';
  }, []);

  const [viewMode, setViewMode] = useState(() =>
    isPlayerLinkLocked ? 'player' : 'coach'
  );

  const [coachActiveTab, setCoachActiveTab] = useState('overview');
  const [overviewGranularity, setOverviewGranularity] = useState('week');
  const [selectedPeriodKey, setSelectedPeriodKey] = useState('all');

  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  const currentClub = useMemo(
    () => appData.clubs.find((c) => c.id === selectedClubId) || appData.clubs[0],
    [appData.clubs, selectedClubId]
  );

  useEffect(() => {
    if (currentClub && !currentClub.categories.includes(selectedCategory)) {
      setSelectedCategory(currentClub.categories[0]);
    }
  }, [currentClub, selectedCategory]);

  const teamPlayers = useMemo(
    () =>
      appData.players.filter(
        (p) => p.clubId === selectedClubId && p.category === selectedCategory
      ),
    [appData.players, selectedClubId, selectedCategory]
  );

  const teamSessions = useMemo(
    () =>
      appData.sessions.filter(
        (s) => s.clubId === selectedClubId && s.category === selectedCategory
      ),
    [appData.sessions, selectedClubId, selectedCategory]
  );

  const teamInjuries = useMemo(
    () =>
      appData.injuries.filter(
        (i) => i.clubId === selectedClubId && i.category === selectedCategory
      ),
    [appData.injuries, selectedClubId, selectedCategory]
  );

  const periodOptions = useMemo(() => {
    const monthsFormatter = new Intl.DateTimeFormat('fr-FR', {
      month: 'long',
      year: 'numeric'
    });

    const getMondayKey = (dateStr) => {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      const day = dt.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      dt.setDate(dt.getDate() + diff);
      const yyyy = dt.getFullYear();
      const mm = String(dt.getMonth() + 1).padStart(2, '0');
      const dd = String(dt.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    const formatWeekRange = (mondayStr) => {
      const [y, m, d] = mondayStr.split('-').map(Number);
      const mon = new Date(y, m - 1, d);
      const sun = new Date(y, m - 1, d + 6);
      const f = (dt) =>
        `${String(dt.getDate()).padStart(2, '0')}/${String(
          dt.getMonth() + 1
        ).padStart(2, '0')}`;
      return `Semaine du ${f(mon)} au ${f(sun)}`;
    };

    const weeksMap = new Map();
    const monthsMap = new Map();

    const sortedSessions = [...teamSessions].sort((a, b) =>
      a.date.localeCompare(b.date)
    );

    sortedSessions.forEach((s) => {
      if (!s.date) return;
      const wKey = getMondayKey(s.date);
      if (!weeksMap.has(wKey)) {
        weeksMap.set(wKey, { key: wKey, label: formatWeekRange(wKey) });
      }
      const mKey = s.date.slice(0, 7);
      if (!monthsMap.has(mKey)) {
        const [y, m] = mKey.split('-').map(Number);
        const rawLabel = monthsFormatter.format(new Date(y, m - 1, 1));
        const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
        monthsMap.set(mKey, { key: mKey, label });
      }
    });

    return {
      weeks: Array.from(weeksMap.values()),
      months: Array.from(monthsMap.values()),
      getMondayKey
    };
  }, [teamSessions]);

  useEffect(() => {
    const list =
      overviewGranularity === 'week'
        ? periodOptions.weeks
        : overviewGranularity === 'month'
        ? periodOptions.months
        : [];
    if (overviewGranularity === 'all') {
      setSelectedPeriodKey('all');
    } else if (list.length > 0 && !list.some((item) => item.key === selectedPeriodKey)) {
      setSelectedPeriodKey(list[0].key);
    }
  }, [overviewGranularity, periodOptions, selectedPeriodKey]);

  const filteredOverviewSessions = useMemo(() => {
    if (overviewGranularity === 'all' || !selectedPeriodKey || selectedPeriodKey === 'all') {
      return teamSessions;
    }
    if (overviewGranularity === 'week') {
      return teamSessions.filter(
        (s) => s.date && periodOptions.getMondayKey(s.date) === selectedPeriodKey
      );
    }
    return teamSessions.filter(
      (s) => s.date && s.date.startsWith(selectedPeriodKey)
    );
  }, [teamSessions, overviewGranularity, selectedPeriodKey, periodOptions]);

  const activePeriodLabel = useMemo(() => {
    if (overviewGranularity === 'all') return 'Toutes les séances enregistrées';
    const list =
      overviewGranularity === 'week' ? periodOptions.weeks : periodOptions.months;
    return list.find((item) => item.key === selectedPeriodKey)?.label || '';
  }, [overviewGranularity, selectedPeriodKey, periodOptions]);

  const playerMetrics = useMemo(() => {
    const activeSessions =
      filteredOverviewSessions.length > 0 ? filteredOverviewSessions : teamSessions;
    const daysCount = overviewGranularity === 'month' ? 28 : 7;

    return teamPlayers.map((player) => {
      const playerEntries = activeSessions.map((session) => {
        const entry = appData.entries.find(
          (e) => e.sessionId === session.id && e.playerId === player.id
        );
        const load = entry ? entry.rpe * entry.duration : 0;
        return {
          sessionId: session.id,
          weekNumber: session.weekNumber || 1,
          dayLabel: session.dayLabel,
          title: session.title,
          type: session.type,
          entry,
          load
        };
      });

      const periodLoad = playerEntries.reduce((acc, item) => acc + item.load, 0);
      const totalMinutes = playerEntries.reduce(
        (acc, item) => acc + (item.entry ? item.entry.duration : 0),
        0
      );
      const completedSessions = playerEntries.filter((item) => item.entry).length;

      const baseChronic = player.chronicLoadAvg || 1100;
      const periodChronic =
        overviewGranularity === 'month' ? baseChronic * 4 : baseChronic;
      const acwr = periodChronic > 0 ? +(periodLoad / periodChronic).toFixed(2) : 0;

      const dailyLoads = Array.from({ length: daysCount }, (_, idx) =>
        idx < playerEntries.length ? playerEntries[idx].load : 0
      );
      const meanDaily = +(periodLoad / daysCount).toFixed(1);
      const varianceSample =
        dailyLoads.reduce((sum, val) => sum + Math.pow(val - periodLoad / daysCount, 2), 0) /
        Math.max(1, daysCount - 1);
      const stdDev = Math.round(Math.sqrt(varianceSample));
      const monotony = stdDev > 0 ? +(meanDaily / stdDev).toFixed(2) : 0;
      const strain = Math.round(periodLoad * monotony);

      const activeInjury = teamInjuries.find(
        (inj) => inj.playerId === player.id && inj.status !== 'Disponible'
      );

      const latestPainEntry = [...playerEntries]
        .reverse()
        .find((pe) => pe.entry && pe.entry.painStatus !== 'ras');

      return {
        ...player,
        playerEntries,
        totalWeeklyLoad: periodLoad,
        meanDaily,
        stdDev,
        totalMinutes,
        completedSessions,
        acwr,
        monotony,
        strain,
        activeInjury,
        latestPainEntry
      };
    });
  }, [
    teamPlayers,
    teamSessions,
    filteredOverviewSessions,
    overviewGranularity,
    appData.entries,
    teamInjuries
  ]);

  const teamSummary = useMemo(() => {
    const activeSessionsCount =
      filteredOverviewSessions.length > 0
        ? filteredOverviewSessions.length
        : teamSessions.length;
    const activePlayers = playerMetrics.filter((p) => p.totalWeeklyLoad > 0);
    const avgWeeklyLoad =
      activePlayers.length > 0
        ? Math.round(
            activePlayers.reduce((sum, p) => sum + p.totalWeeklyLoad, 0) /
              activePlayers.length
          )
        : 0;

    const totalPossibleResponses = teamPlayers.length * activeSessionsCount;
    const totalActualResponses = playerMetrics.reduce(
      (sum, p) => sum + p.completedSessions,
      0
    );
    const responseRate =
      totalPossibleResponses > 0
        ? Math.round((totalActualResponses / totalPossibleResponses) * 100)
        : 0;

    const vigilancePlayers = playerMetrics.filter(
      (p) => p.acwr > 1.35 || p.activeInjury || p.latestPainEntry
    );

    return {
      avgWeeklyLoad,
      responseRate,
      totalActualResponses,
      totalPossibleResponses,
      activeSessionsCount,
      vigilanceCount: vigilancePlayers.length,
      injuredCount: teamInjuries.filter((i) => i.status !== 'Disponible').length
    };
  }, [
    playerMetrics,
    teamPlayers.length,
    teamSessions.length,
    filteredOverviewSessions.length,
    teamInjuries
  ]);

  const handleSaveRpeEntry = ({
    sessionId,
    playerId,
    newPlayerInfo,
    rpe,
    duration,
    isCustomDuration,
    painStatus,
    painZone,
    painLevel
  }) => {
    setAppData((prev) => {
      let targetPlayerId = playerId;
      let updatedPlayers = [...prev.players];

      if (!targetPlayerId && newPlayerInfo) {
        targetPlayerId = 'p_' + Date.now();
        updatedPlayers.push({
          id: targetPlayerId,
          clubId: selectedClubId,
          category: selectedCategory,
          number: updatedPlayers.length + 1,
          firstName: newPlayerInfo.firstName.trim(),
          lastName: newPlayerInfo.lastName.trim(),
          position: newPlayerInfo.position || 'Milieu',
          medicalStatus: 'Apte',
          chronicLoadAvg: 1100
        });
      }

      const nowStr = new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit'
      });

      const existingIdx = prev.entries.findIndex(
        (e) => e.sessionId === sessionId && e.playerId === targetPlayerId
      );

      const newEntryObj = {
        id: existingIdx >= 0 ? prev.entries[existingIdx].id : 'e_' + Date.now(),
        sessionId,
        playerId: targetPlayerId,
        rpe: Number(rpe),
        duration: Number(duration),
        isCustomDuration: Boolean(isCustomDuration),
        painStatus: painStatus || 'ras',
        painZone: painStatus !== 'ras' ? painZone : '',
        painLevel: painStatus !== 'ras' ? Number(painLevel) : 0,
        timestamp: `Aujourd'hui ${nowStr}`
      };

      const updatedEntries =
        existingIdx >= 0
          ? prev.entries.map((e, i) => (i === existingIdx ? newEntryObj : e))
          : [...prev.entries, newEntryObj];

      let updatedInjuries = [...prev.injuries];
      if (painStatus === 'blessure' || painStatus === 'gene') {
        const alreadyOpen = updatedInjuries.find(
          (inj) =>
            inj.playerId === targetPlayerId &&
            inj.zone === painZone &&
            inj.status !== 'Disponible'
        );
        if (!alreadyOpen) {
          updatedInjuries.unshift({
            id: 'inj_' + Date.now(),
            clubId: selectedClubId,
            category: selectedCategory,
            playerId: targetPlayerId,
            dateReported: new Date().toISOString().split('T')[0],
            zone: painZone || 'Non précisée',
            painLevel: Number(painLevel) || 4,
            status:
              painStatus === 'blessure'
                ? 'Soins / Protocole kiné'
                : 'À surveiller (Gêne)',
            expectedReturn: 'À évaluer par le staff',
            notes: `Signalé lors du check-in RPE (${
              painStatus === 'blessure' ? 'Douleur déclarée' : 'Gêne ressentie'
            }).`
          });
        }
      }

      return {
        ...prev,
        players: updatedPlayers,
        entries: updatedEntries,
        injuries: updatedInjuries
      };
    });

    showToast(
      `Check-in enregistré ! Charge calculée : ${rpe * duration} UA`,
      'success'
    );
  };

  const handleUpdateSession = (sessionId, updates, applyToAllEntries = false) => {
    setAppData((prev) => {
      const updatedSessions = prev.sessions.map((s) =>
        s.id === sessionId ? { ...s, ...updates } : s
      );

      let updatedEntries = prev.entries;
      if (updates.effectiveDuration !== undefined) {
        const newEff = Number(updates.effectiveDuration);
        updatedEntries = prev.entries.map((e) => {
          if (e.sessionId !== sessionId) return e;
          if (applyToAllEntries || !e.isCustomDuration) {
            return { ...e, duration: newEff, isCustomDuration: false };
          }
          return e;
        });
      }

      return {
        ...prev,
        sessions: updatedSessions,
        entries: updatedEntries
      };
    });
    showToast('Paramètres de la séance mis à jour et charges recalculées.');
  };

  const handleDeleteSession = (sessionId) => {
    setAppData((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== sessionId),
      entries: prev.entries.filter((e) => e.sessionId !== sessionId)
    }));
    setCoachActiveTab('overview');
    showToast('Séance supprimée.');
  };

  const handleDeleteEntry = (sessionId, playerId) => {
    setAppData((prev) => ({
      ...prev,
      entries: prev.entries.filter(
        (e) => !(e.sessionId === sessionId && e.playerId === playerId)
      )
    }));
    showToast('Saisie joueur réinitialisée (Absent / Non renseigné).');
  };

  const handleCreateSession = (newSession) => {
    const id = 's_' + Date.now();
    setAppData((prev) => ({
      ...prev,
      sessions: [
        ...prev.sessions,
        {
          ...newSession,
          id,
          clubId: selectedClubId,
          category: selectedCategory,
          weekNumber: 3
        }
      ]
    }));
    setCoachActiveTab(id);
    showToast(`Séance "${newSession.title}" créée avec succès.`);
  };

  const handleAddClubOrCategory = ({ clubName, categoryName, isNewClub }) => {
    setAppData((prev) => {
      if (isNewClub && clubName.trim()) {
        const newClubId = 'club-' + Date.now();
        const cat = categoryName.trim() || 'U18 R1';
        setSelectedClubId(newClubId);
        setSelectedCategory(cat);
        return {
          ...prev,
          clubs: [
            ...prev.clubs,
            {
              id: newClubId,
              name: clubName.trim(),
              city: 'Club Amateur',
              primaryColor: '#047857',
              categories: [cat]
            }
          ]
        };
      } else if (categoryName.trim()) {
        const updatedClubs = prev.clubs.map((c) => {
          if (c.id === selectedClubId && !c.categories.includes(categoryName.trim())) {
            return { ...c, categories: [...c.categories, categoryName.trim()] };
          }
          return c;
        });
        setSelectedCategory(categoryName.trim());
        return { ...prev, clubs: updatedClubs };
      }
      return prev;
    });
    showToast('Structure mise à jour avec succès.');
  };

  const handleAddPlayer = (playerObj) => {
    setAppData((prev) => ({
      ...prev,
      players: [
        ...prev.players,
        {
          ...playerObj,
          id: 'p_' + Date.now(),
          clubId: selectedClubId,
          category: selectedCategory,
          number: playerObj.number || prev.players.length + 1,
          medicalStatus: 'Apte',
          chronicLoadAvg: 1100
        }
      ]
    }));
    showToast(`${playerObj.firstName} ${playerObj.lastName} ajouté à l'effectif.`);
  };

  const handleUpdatePlayer = (playerId, updates) => {
    setAppData((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === playerId ? { ...p, ...updates } : p
      )
    }));
    showToast('Fiche joueur mise à jour.');
  };

  const handleDeletePlayer = (playerId) => {
    setAppData((prev) => ({
      ...prev,
      players: prev.players.filter((p) => p.id !== playerId),
      entries: prev.entries.filter((e) => e.playerId !== playerId)
    }));
    showToast('Joueur retiré de l’effectif.');
  };

  const handleUpdateInjuryStatus = (injuryId, newStatus, expectedReturn, notes) => {
    setAppData((prev) => ({
      ...prev,
      injuries: prev.injuries.map((inj) =>
        inj.id === injuryId
          ? {
              ...inj,
              status: newStatus,
              expectedReturn: expectedReturn ?? inj.expectedReturn,
              notes: notes ?? inj.notes
            }
          : inj
      )
    }));
    showToast('Dossier médical mis à jour.');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAppData(INITIAL_DATA);
    setSelectedClubId('fc-bondues');
    setSelectedCategory('U18 R1');
    setCoachActiveTab('overview');
    showToast('Données de démonstration FC Bondues U18 R1 réinitialisées.');
  };

  const handleCopyPlayerLink = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const playerUrl = `${baseUrl}?mode=joueur`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(playerUrl);
      showToast('Lien Joueur copié ! Prêt à coller dans le groupe WhatsApp U18 R1.');
    } else {
      showToast(`Lien Joueur : ${playerUrl}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <header className="bg-slate-950 text-white border-b border-emerald-900/60 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-800 flex items-center justify-center shadow-inner border border-emerald-400/30 shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold tracking-tight text-base sm:text-lg text-white">
                      {currentClub.name}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {selectedCategory}
                    </span>
                    {syncStatus === 'connected' ? (
                      <span
                        className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-300"
                        title="Base de données Cloud Supabase connectée en temps réel"
                      >
                        <Cloud className="w-3 h-3" /> Cloud Sync
                      </span>
                    ) : syncStatus === 'syncing' ? (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300">
                        <RefreshCw className="w-3 h-3 animate-spin" /> Sync...
                      </span>
                    ) : (
                      <span
                        className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-slate-800 text-slate-400"
                        title="Mode local actif (connecte Supabase pour partager entre appareils)"
                      >
                        <CloudOff className="w-3 h-3" /> Local
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 hidden sm:block">
                    AMS Performance • Protocole Borg CR-10 &amp; Charge Foster
                  </p>
                </div>
              </div>

              {!isPlayerLinkLocked && (
                <div className="flex lg:hidden bg-slate-900 p-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setViewMode('coach')}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                      viewMode === 'coach'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Coach
                  </button>
                  <button
                    onClick={() => setViewMode('player')}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                      viewMode === 'player'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    Joueur
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm">
                <Building2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" />
                <select
                  aria-label="Sélectionner un club"
                  value={selectedClubId}
                  onChange={(e) => setSelectedClubId(e.target.value)}
                  className="bg-transparent text-white font-medium focus:outline-none cursor-pointer pr-1"
                >
                  {appData.clubs.map((club) => (
                    <option key={club.id} value={club.id} className="bg-slate-900 text-white">
                      {club.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm">
                <Users className="w-4 h-4 text-emerald-400 mr-2 shrink-0" />
                <select
                  aria-label="Sélectionner une catégorie"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-transparent text-white font-medium focus:outline-none cursor-pointer pr-1"
                >
                  {currentClub.categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-slate-900 text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {!isPlayerLinkLocked && (
                <div className="hidden lg:flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setViewMode('coach')}
                    className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition ${
                      viewMode === 'coach'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Espace Coach / Staff
                  </button>
                  <button
                    onClick={() => setViewMode('player')}
                    className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition ${
                      viewMode === 'player'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    Portail Joueur (Saisie RPE)
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500/50 flex items-center gap-3 animate-fade-in">
          <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7">
        {viewMode === 'player' ? (
          <PlayerCheckInPortal
            club={currentClub}
            category={selectedCategory}
            players={teamPlayers}
            sessions={teamSessions}
            entries={appData.entries}
            isPlayerLinkLocked={isPlayerLinkLocked}
            onSubmitRpe={handleSaveRpeEntry}
            onSwitchToCoach={() => setViewMode('coach')}
          />
        ) : (
          <CoachDashboard
            club={currentClub}
            category={selectedCategory}
            players={teamPlayers}
            sessions={teamSessions}
            entries={appData.entries}
            injuries={teamInjuries}
            playerMetrics={playerMetrics}
            teamSummary={teamSummary}
            activeTab={coachActiveTab}
            setActiveTab={setCoachActiveTab}
            overviewGranularity={overviewGranularity}
            setOverviewGranularity={setOverviewGranularity}
            selectedPeriodKey={selectedPeriodKey}
            setSelectedPeriodKey={setSelectedPeriodKey}
            periodOptions={periodOptions}
            activePeriodLabel={activePeriodLabel}
            filteredOverviewSessions={filteredOverviewSessions}
            onSaveEntry={handleSaveRpeEntry}
            onDeleteEntry={handleDeleteEntry}
            onCreateSession={handleCreateSession}
            onUpdateSession={handleUpdateSession}
            onDeleteSession={handleDeleteSession}
            onAddClubOrCategory={handleAddClubOrCategory}
            onAddPlayer={handleAddPlayer}
            onUpdatePlayer={handleUpdatePlayer}
            onDeletePlayer={handleDeletePlayer}
            onUpdateInjuryStatus={handleUpdateInjuryStatus}
            onResetDemo={handleResetDemo}
            onOpenPlayerPortal={() => setViewMode('player')}
            onCopyPlayerLink={handleCopyPlayerLink}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 px-4 text-center text-xs text-slate-500">
        <p>
          <strong>{currentClub.name} ({selectedCategory})</strong> — Suivi de la charge interne selon la méthode{' '}
          <span className="text-slate-700 font-medium">Session-RPE de Foster (2001)</span> &amp;{' '}
          <span className="text-slate-700 font-medium">Échelle CR-10 de Borg</span>. Charge (UA) = RPE × Temps effectif (min).
        </p>
      </footer>
    </div>
  );
}

// ============================================================================
// 1. PORTAIL JOUEUR (CHECK-IN POST-SÉANCE / MATCH MOBILE-FIRST)
// ============================================================================
function PlayerCheckInPortal({
  club,
  category,
  players,
  sessions,
  entries,
  isPlayerLinkLocked,
  onSubmitRpe,
  onSwitchToCoach
}) {
  const [isNewPlayer, setIsNewPlayer] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [position, setPosition] = useState('Milieu');

  const [selectedSessionId, setSelectedSessionId] = useState(
    sessions[sessions.length - 1]?.id || ''
  );
  const [duration, setDuration] = useState(70);
  const [isCustomDuration, setIsCustomDuration] = useState(false);
  const [rpe, setRpe] = useState(null);

  const [painStatus, setPainStatus] = useState('ras');
  const [painZone, setPainZone] = useState('Ischio-jambiers');
  const [painLevel, setPainLevel] = useState(3);

  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === selectedSessionId) || sessions[0],
    [sessions, selectedSessionId]
  );

  useEffect(() => {
    if (activeSession) {
      const existing = entries.find(
        (e) => e.sessionId === activeSession.id && e.playerId === selectedPlayerId
      );
      if (existing) {
        setDuration(existing.duration);
        setIsCustomDuration(
          activeSession.type === 'match' ? true : Boolean(existing.isCustomDuration)
        );
        setRpe(existing.rpe);
        setPainStatus(existing.painStatus || 'ras');
        if (existing.painZone) setPainZone(existing.painZone);
        if (existing.painLevel) setPainLevel(existing.painLevel);
      } else {
        setDuration(activeSession.effectiveDuration);
        setIsCustomDuration(activeSession.type === 'match');
        setRpe(null);
        setPainStatus('ras');
      }
    }
  }, [activeSession, selectedPlayerId, entries]);

  const handleToggleCustomDuration = (checked) => {
    setIsCustomDuration(checked);
    if (!checked && activeSession) {
      setDuration(activeSession.effectiveDuration);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isNewPlayer && !selectedPlayerId) {
      setErrorMsg('Sélectionne ton nom et prénom dans la liste (ou clique sur "Nouveau joueur").');
      return;
    }
    if (isNewPlayer && (!firstName.trim() || !lastName.trim())) {
      setErrorMsg('Renseigne ton prénom et ton nom de famille.');
      return;
    }
    if (!activeSession) {
      setErrorMsg('Aucune séance sélectionnée.');
      return;
    }
    if (rpe === null || rpe === undefined) {
      setErrorMsg('Évalue ton niveau d’effort sur l’échelle de Borg (0 à 10).');
      return;
    }
    if (!duration || duration <= 0) {
      setErrorMsg('Indique un temps effectif valide en minutes.');
      return;
    }

    onSubmitRpe({
      sessionId: activeSession.id,
      playerId: isNewPlayer ? null : selectedPlayerId,
      newPlayerInfo: isNewPlayer ? { firstName, lastName, position } : null,
      rpe,
      duration,
      isCustomDuration: activeSession.type === 'match' ? true : isCustomDuration,
      painStatus,
      painZone,
      painLevel
    });

    setSubmittedSuccess(true);
  };

  const resetForNextPlayer = () => {
    setSubmittedSuccess(false);
    setSelectedPlayerId('');
    setFirstName('');
    setLastName('');
    setIsNewPlayer(false);
    setIsCustomDuration(activeSession?.type === 'match');
    setDuration(activeSession?.effectiveDuration || 70);
    setRpe(null);
    setPainStatus('ras');
  };

  if (submittedSuccess) {
    const selectedScale = BORG_CR10_SCALE.find((b) => b.value === rpe);
    const calculatedLoad = rpe * duration;
    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg border border-emerald-200 p-6 sm:p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-1">
          Données transmises au staff !
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Merci pour ton sérieux. Ton RPE a été enregistré pour{' '}
          <span className="font-semibold text-slate-800">{activeSession?.title}</span>.
        </p>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6 text-left space-y-2.5">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Note Borg CR-10 :</span>
            <span className="font-bold text-slate-900">
              {rpe}/10 — {selectedScale?.label}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">
              {activeSession?.type === 'match' ? 'Temps de jeu effectif :' : 'Temps effectif séance :'}
            </span>
            <span className="font-bold text-slate-900">{duration} min</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
            <span className="text-slate-600 font-medium">Charge interne calculée :</span>
            <span className="font-extrabold text-emerald-700 text-base">
              {calculatedLoad} UA
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={resetForNextPlayer}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition shadow-sm"
          >
            Saisir un autre joueur
          </button>
          {!isPlayerLinkLocked && (
            <button
              onClick={onSwitchToCoach}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition"
            >
              Voir le tableau Coach
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 text-white rounded-2xl p-5 sm:p-6 mb-5 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 px-2.5 py-1 rounded-full border border-emerald-400/30">
            Check-in Joueur • {club.name} {category}
          </span>
          <Smartphone className="w-5 h-5 text-emerald-300" />
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          Évaluation Post-Séance / Match
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 flex items-start gap-1.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
          <span>
            <strong>Protocole scientifique :</strong> À remplir idéalement{' '}
            <strong>15 à 30 minutes après la fin</strong> de l’effort pour évaluer la charge globale sans biais de récence.
          </span>
        </p>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-5">
        {errorMsg && (
          <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-extrabold uppercase tracking-wide text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
                1
              </span>
              Identité du Joueur
            </label>
            <button
              type="button"
              onClick={() => setIsNewPlayer(!isNewPlayer)}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline"
            >
              {isNewPlayer ? 'Choisir dans la liste' : '+ Nouveau joueur'}
            </button>
          </div>

          {!isNewPlayer ? (
            <div>
              <select
                value={selectedPlayerId}
                onChange={(e) => setSelectedPlayerId(e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl text-base font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="">-- Sélectionne ton Nom &amp; Prénom --</option>
                {[...players]
                  .sort((a, b) => a.lastName.localeCompare(b.lastName))
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.lastName.toUpperCase()} {p.firstName} ({p.position})
                    </option>
                  ))}
              </select>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Prénom"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Nom"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium"
              />
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium"
              >
                <option value="Gardien">Gardien</option>
                <option value="Défenseur">Défenseur</option>
                <option value="Milieu">Milieu</option>
                <option value="Attaquant">Attaquant</option>
              </select>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <label className="text-sm font-extrabold uppercase tracking-wide text-slate-800 flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
              2
            </span>
            Séance ou Match concerné
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-4">
            {sessions.map((s) => {
              const active = s.id === activeSession?.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSessionId(s.id)}
                  className={`p-3 rounded-xl border text-left transition ${
                    active
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        s.type === 'match'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {s.type === 'match' ? 'Match' : 'Entraînement'}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {s.type === 'match' ? 'Temps jeu' : `${s.effectiveDuration}m eff.`}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900">{s.dayLabel}</div>
                  <div className="text-xs text-slate-500 truncate">{s.theme}</div>
                </button>
              );
            })}
          </div>

          {activeSession && (
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    {activeSession.type === 'match' ? (
                      <>
                        <Clock className="w-4 h-4 text-amber-600" />
                        Ton temps de jeu effectif en match (minutes)
                      </>
                    ) : isCustomDuration ? (
                      <>
                        <Unlock className="w-4 h-4 text-amber-600" />
                        Durée individuelle exceptionnelle (minutes)
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-emerald-600" />
                        Temps effectif fixé par le coach
                      </>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeSession.type === 'match'
                      ? 'Indique exactement le nombre de minutes jouées lors du match (ex: 90, 75, 45, 20).'
                      : isCustomDuration
                      ? `Durée standard de la séance : ${activeSession.effectiveDuration} min. Saisis ton temps réel uniquement en cas d'exception.`
                      : `Séance de ${activeSession.totalDuration || 90} min totales → ${activeSession.effectiveDuration} min de travail effectif mesurées par le coach.`}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeSession.type === 'match' || isCustomDuration ? (
                    <input
                      type="number"
                      min="1"
                      max="150"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-24 p-2.5 text-center font-extrabold text-lg bg-white border-2 border-emerald-500 rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    />
                  ) : (
                    <div className="px-4 py-2 bg-emerald-100/80 border border-emerald-300 rounded-xl font-black text-lg text-emerald-900 flex items-center gap-1.5">
                      <Lock className="w-4 h-4 text-emerald-700" />
                      {activeSession.effectiveDuration}
                    </div>
                  )}
                  <span className="text-sm font-bold text-slate-600">min</span>
                </div>
              </div>

              {activeSession.type !== 'match' && (
                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-600 hover:text-slate-900">
                    <input
                      type="checkbox"
                      checked={isCustomDuration}
                      onChange={(e) => handleToggleCustomDuration(e.target.checked)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    Cas particulier (sortie anticipée sur gêne, retard, séance adaptée...)
                  </label>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="mb-3">
            <label className="text-sm font-extrabold uppercase tracking-wide text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
                3
              </span>
              Échelle de Borg CR-10 (Perception de l’effort)
            </label>
            <p className="text-sm font-semibold text-slate-700 mt-2 bg-slate-100 p-3 rounded-xl border-l-4 border-emerald-600">
              « Comment s’est passée ta séance ? Quelle a été l’intensité globale perçue de l’effort ? »
            </p>
          </div>

          <div className="space-y-2 mt-4">
            {BORG_CR10_SCALE.map((item) => {
              const isSelected = rpe === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setRpe(item.value)}
                  className={`w-full p-3 rounded-xl border-2 transition-all flex items-center justify-between text-left ${
                    isSelected ? item.activeColor + ' shadow-md scale-[1.01]' : item.color + ' hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white/80 text-slate-900 shadow-xs'
                      }`}
                    >
                      {item.value}
                    </span>
                    <div>
                      <div className="font-extrabold text-sm sm:text-base leading-tight">
                        {item.label}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-white/90' : 'text-slate-600'
                        }`}
                      >
                        {item.sublabel}
                      </div>
                    </div>
                  </div>
                  {isSelected && <CheckCircle2 className="w-6 h-6 text-white shrink-0" />}
                </button>
              );
            })}
          </div>

          {rpe !== null && (
            <div className="mt-4 p-3.5 rounded-xl bg-emerald-950 text-white flex items-center justify-between">
              <span className="text-xs sm:text-sm text-emerald-200">
                Charge interne calculée (RPE {rpe} × {duration} min) :
              </span>
              <span className="text-lg sm:text-xl font-black text-emerald-400">
                {rpe * duration} UA
              </span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <label className="text-sm font-extrabold uppercase tracking-wide text-slate-800 flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
              4
            </span>
            État physique &amp; Prévention blessures
          </label>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => setPainStatus('ras')}
              className={`p-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition ${
                painStatus === 'ras'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              ✅ RAS (Aucune douleur)
            </button>
            <button
              type="button"
              onClick={() => setPainStatus('gene')}
              className={`p-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition ${
                painStatus === 'gene'
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              ⚠️ Gêne / Raideur
            </button>
            <button
              type="button"
              onClick={() => setPainStatus('blessure')}
              className={`p-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition ${
                painStatus === 'blessure'
                  ? 'bg-red-600 text-white border-red-700 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              🩹 Douleur / Blessure
            </button>
          </div>

          {painStatus !== 'ras' && (
            <div className="mt-4 p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Localisation anatomique
                </label>
                <select
                  value={painZone}
                  onChange={(e) => setPainZone(e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold"
                >
                  {ANATOMICAL_ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Intensité de la douleur (1 à 10)</span>
                  <span className="text-red-600 font-extrabold">{painLevel} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={painLevel}
                  onChange={(e) => setPainLevel(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-base sm:text-lg rounded-2xl shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-6 h-6" />
          Envoyer mon RPE au staff {club.name}
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 2. ESPACE COACH / STAFF (VUE D'ENSEMBLE + ONGLETS PAR SÉANCE + INFIRMERIE)
// ============================================================================
function CoachDashboard({
  club,
  category,
  players,
  sessions,
  entries,
  injuries,
  playerMetrics,
  teamSummary,
  activeTab,
  setActiveTab,
  overviewGranularity,
  setOverviewGranularity,
  selectedPeriodKey,
  setSelectedPeriodKey,
  periodOptions,
  activePeriodLabel,
  filteredOverviewSessions,
  onSaveEntry,
  onDeleteEntry,
  onCreateSession,
  onUpdateSession,
  onDeleteSession,
  onAddClubOrCategory,
  onAddPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onUpdateInjuryStatus,
  onResetDemo,
  onOpenPlayerPortal,
  onCopyPlayerLink
}) {
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [showStructureModal, setShowStructureModal] = useState(false);

  const handleExportCsv = () => {
    const headers = [
      'N°',
      'Nom',
      'Prénom',
      'Poste',
      ...sessions.flatMap((s) => [`${s.dayLabel} (min)`, `${s.dayLabel} RPE`, `${s.dayLabel} CW (u.a.)`]),
      'CW Totale Période (u.a.)',
      'CW Moy/Jour (u.a.)',
      'Écart-type (STDEV)',
      'Monotonie',
      'Contrainte (u.a.)',
      'Ratio ACWR'
    ];

    const rows = playerMetrics.map((p) => {
      const sessionCols = sessions.flatMap((s) => {
        const pe = p.playerEntries.find((item) => item.sessionId === s.id);
        return [
          pe?.entry ? pe.entry.duration : '',
          pe?.entry ? pe.entry.rpe : '',
          pe?.entry ? pe.load : 0
        ];
      });
      return [
        p.number || '',
        p.lastName,
        p.firstName,
        p.position,
        ...sessionCols,
        p.totalWeeklyLoad,
        p.meanDaily,
        p.stdDev,
        p.monotony,
        p.strain,
        p.acwr
      ];
    });

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Suivi_RPE_${club.name.replace(/\s+/g, '_')}_${category.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Tableau de Bord Staff — {club.name} ({category})
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Contrôle total Coach : paramètres de séances, temps effectif, RPE Borg CR-10, CW (u.a.), Monotonie &amp; ACWR.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onCopyPlayerLink}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xs transition"
            title="Copie le lien direct ?mode=joueur pour l'envoyer sur WhatsApp"
          >
            <Share2 className="w-4 h-4" />
            Copier lien Joueur (WhatsApp)
          </button>
          <button
            onClick={onOpenPlayerPortal}
            className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition"
          >
            <Smartphone className="w-4 h-4" />
            Aperçu Joueur
          </button>
          <button
            onClick={() => setShowNewSessionModal(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            Séance / Match
          </button>
          <button
            onClick={handleExportCsv}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
            title="Télécharger le tableau au format Excel (CSV)"
          >
            <Download className="w-4 h-4 text-emerald-700" />
            Export Excel
          </button>
          <button
            onClick={() => setShowStructureModal(true)}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
            title="Ajouter une catégorie ou un autre club"
          >
            <Building2 className="w-4 h-4" />
            + Catégorie / Club
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition border ${
            activeTab === 'overview'
              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-emerald-500" />
          Vue d’ensemble &amp; Synthèse
        </button>

        {sessions.map((session) => {
          const count = entries.filter((e) => e.sessionId === session.id).length;
          const isActive = activeTab === session.id;
          return (
            <button
              key={session.id}
              onClick={() => setActiveTab(session.id)}
              className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition border ${
                isActive
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Calendar
                className={`w-4 h-4 ${
                  isActive
                    ? 'text-emerald-200'
                    : session.type === 'match'
                    ? 'text-amber-500'
                    : 'text-emerald-600'
                }`}
              />
              <span>{session.dayLabel}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-emerald-800 text-emerald-100'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}/{players.length}
              </span>
            </button>
          );
        })}

        <button
          onClick={() => setActiveTab('medical')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition border ${
            activeTab === 'medical'
              ? 'bg-rose-700 text-white border-rose-700 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <HeartPulse
            className={`w-4 h-4 ${
              activeTab === 'medical' ? 'text-rose-200' : 'text-rose-600'
            }`}
          />
          Infirmerie ({injuries.filter((i) => i.status !== 'Disponible').length})
        </button>

        <button
          onClick={() => setActiveTab('players')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition border ${
            activeTab === 'players'
              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4 text-slate-400" />
          Effectif ({players.length})
        </button>
      </div>

      {activeTab === 'overview' && (
        <WeeklyOverviewTab
          sessions={
            filteredOverviewSessions.length > 0
              ? filteredOverviewSessions
              : sessions
          }
          playerMetrics={playerMetrics}
          teamSummary={teamSummary}
          overviewGranularity={overviewGranularity}
          setOverviewGranularity={setOverviewGranularity}
          selectedPeriodKey={selectedPeriodKey}
          setSelectedPeriodKey={setSelectedPeriodKey}
          periodOptions={periodOptions}
          activePeriodLabel={activePeriodLabel}
          onSelectSession={(sessionId) => setActiveTab(sessionId)}
          onResetDemo={onResetDemo}
        />
      )}

      {sessions.some((s) => s.id === activeTab) && (
        <SessionDetailTab
          session={sessions.find((s) => s.id === activeTab)}
          players={players}
          entries={entries}
          onSaveEntry={onSaveEntry}
          onDeleteEntry={onDeleteEntry}
          onUpdateSession={onUpdateSession}
          onDeleteSession={onDeleteSession}
        />
      )}

      {activeTab === 'medical' && (
        <MedicalTab
          injuries={injuries}
          players={players}
          onUpdateInjuryStatus={onUpdateInjuryStatus}
        />
      )}

      {activeTab === 'players' && (
        <RosterTab
          players={players}
          playerMetrics={playerMetrics}
          onAddPlayer={onAddPlayer}
          onUpdatePlayer={onUpdatePlayer}
          onDeletePlayer={onDeletePlayer}
        />
      )}

      {showNewSessionModal && (
        <CreateSessionModal
          onClose={() => setShowNewSessionModal(false)}
          onCreate={(data) => {
            onCreateSession(data);
            setShowNewSessionModal(false);
          }}
        />
      )}

      {showStructureModal && (
        <AddStructureModal
          currentClub={club}
          onClose={() => setShowStructureModal(false)}
          onSave={(data) => {
            onAddClubOrCategory(data);
            setShowStructureModal(false);
          }}
        />
      )}
    </div>
  );
}

// ============================================================================
// SOUS-ONGLET A : VUE D'ENSEMBLE HEBDOMADAIRE / MENSUELLE
// ============================================================================
function WeeklyOverviewTab({
  sessions,
  playerMetrics,
  teamSummary,
  overviewGranularity,
  setOverviewGranularity,
  selectedPeriodKey,
  setSelectedPeriodKey,
  periodOptions,
  activePeriodLabel,
  onSelectSession,
  onResetDemo
}) {
  const chartData = useMemo(() => {
    return playerMetrics.map((p) => {
      const row = {
        name: `${p.firstName} ${p.lastName.charAt(0)}.`,
        fullName: `${p.firstName} ${p.lastName}`,
        Total: p.totalWeeklyLoad,
        ACWR: p.acwr
      };
      p.playerEntries.forEach((pe) => {
        row[pe.dayLabel] = pe.load;
      });
      return row;
    });
  }, [playerMetrics]);

  const sessionColors = ['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6', '#ec4899'];
  const currentPeriodList =
    overviewGranularity === 'week' ? periodOptions.weeks : periodOptions.months;
  const referenceThreshold = overviewGranularity === 'month' ? 5500 : 1500;

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500 block">
              Période d’analyse de charge
            </span>
            <span className="text-sm font-extrabold text-slate-900">
              {activePeriodLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setOverviewGranularity('week')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                overviewGranularity === 'week'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par Semaine
            </button>
            <button
              type="button"
              onClick={() => setOverviewGranularity('month')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                overviewGranularity === 'month'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par Mois
            </button>
            <button
              type="button"
              onClick={() => setOverviewGranularity('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                overviewGranularity === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Global
            </button>
          </div>

          {overviewGranularity !== 'all' && currentPeriodList.length > 0 && (
            <select
              aria-label="Choisir la semaine ou le mois"
              value={selectedPeriodKey}
              onChange={(e) => setSelectedPeriodKey(e.target.value)}
              className="px-3 py-2 bg-emerald-50 border border-emerald-300 rounded-xl text-xs sm:text-sm font-bold text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {currentPeriodList.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>
              {overviewGranularity === 'month'
                ? 'CW Mensuelle Moyenne'
                : overviewGranularity === 'week'
                ? 'CW Hebdo Moyenne'
                : 'CW Cumulée Moyenne'}
            </span>
            <Activity className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">
            {teamSummary.avgWeeklyLoad}{' '}
            <span className="text-sm font-bold text-slate-400">u.a.</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {activePeriodLabel}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Taux de Réponse RPE</span>
            <UserCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700">
            {teamSummary.responseRate}%
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {teamSummary.totalActualResponses} / {teamSummary.totalPossibleResponses} retours sur {teamSummary.activeSessionsCount} séance(s)
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Alertes Charge / ACWR</span>
            <TrendingUp className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-600">
            {teamSummary.vigilanceCount}{' '}
            <span className="text-sm font-bold text-slate-400">joueurs</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Ratio ACWR &gt; 1.35 ou douleur signalée
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Infirmerie Active</span>
            <HeartPulse className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rose-600">
            {teamSummary.injuredCount}{' '}
            <span className="text-sm font-bold text-slate-400">dossiers</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Joueurs en soins, réathlétisation ou vigilance
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sessions.map((session) => {
          const sEntries = playerMetrics
            .map((p) => p.playerEntries.find((pe) => pe.sessionId === session.id))
            .filter((pe) => pe && pe.entry);

          const avgRpe =
            sEntries.length > 0
              ? (
                  sEntries.reduce((sum, item) => sum + item.entry.rpe, 0) /
                  sEntries.length
                ).toFixed(1)
              : '-';

          const avgLoad =
            sEntries.length > 0
              ? Math.round(
                  sEntries.reduce((sum, item) => sum + item.load, 0) /
                    sEntries.length
                )
              : 0;

          const totalDur = session.totalDuration || 90;
          const pctEffective =
            totalDur > 0 ? Math.round((session.effectiveDuration / totalDur) * 100) : 100;

          return (
            <div
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-emerald-500 cursor-pointer transition shadow-xs group"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-xs font-bold uppercase px-2.5 py-0.5 rounded-full ${
                    session.type === 'match'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {session.type === 'match'
                    ? 'Match Officiel'
                    : `${session.effectiveDuration} / ${totalDur} min (${pctEffective}%)`}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900">
                {session.title}
              </h3>
              <p className="text-xs text-slate-500 mb-3">{session.theme}</p>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">Présents</div>
                  <div className="text-sm font-extrabold text-slate-800">
                    {sEntries.length}/{playerMetrics.length}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">RPE Moyen</div>
                  <div className="text-sm font-extrabold text-emerald-700">
                    {avgRpe} / 10
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">CW Moy.</div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {avgLoad} u.a.
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Répartition de la Charge Interne par Joueur (Unités Arbitraires)
            </h2>
            <p className="text-xs text-slate-500">
              Cumul des séances d’entraînement et matchs — Repère vigilance élevée à {referenceThreshold} u.a.
            </p>
          </div>
          <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full self-start">
            Formule : RPE (0-10) × Temps effectif (min)
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 15, left: -15, bottom: 25 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: '#475569', fontWeight: 600 }}
                interval={0}
                angle={-35}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
              <ReferenceLine
                y={referenceThreshold}
                stroke="#f59e0b"
                strokeDasharray="4 4"
                label={{
                  value: `Seuil Vigilance (${referenceThreshold} u.a.)`,
                  position: 'insideTopRight',
                  fill: '#d97706',
                  fontSize: 11
                }}
              />
              {sessions.map((s, idx) => (
                <Bar
                  key={s.id}
                  dataKey={s.dayLabel}
                  stackId="a"
                  fill={sessionColors[idx % sessionColors.length]}
                  radius={
                    idx === sessions.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]
                  }
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Synthèse Individuelle &amp; Calculs Foster / ACWR — {activePeriodLabel}
            </h2>
            <p className="text-xs text-slate-500">
              CW (u.a.) = Durée effective × RPE • Monotonie = CW moy/j ÷ Écart-type • Contrainte = CW Période × Monotonie.
            </p>
          </div>
          <button
            onClick={onResetDemo}
            className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Restaurer données Excel
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
                <th className="py-3 px-4 sticky left-0 bg-slate-50 z-10">Joueur</th>
                {sessions.map((s) => (
                  <th key={s.id} className="py-3 px-3 text-center whitespace-nowrap">
                    {s.dayLabel}
                    <span className="block font-normal text-[10px] text-slate-400">
                      {s.type === 'match' ? 'Match' : `${s.effectiveDuration}m eff.`}
                    </span>
                  </th>
                ))}
                <th className="py-3 px-3 text-center bg-emerald-50/60 text-emerald-900">
                  {overviewGranularity === 'month'
                    ? 'CW Mois'
                    : overviewGranularity === 'week'
                    ? 'CW Semaine'
                    : 'CW Totale'}
                </th>
                <th className="py-3 px-3 text-center">CW moy/j</th>
                <th className="py-3 px-3 text-center">Écart-type</th>
                <th className="py-3 px-3 text-center">Monotonie</th>
                <th className="py-3 px-3 text-center">Contrainte</th>
                <th className="py-3 px-3 text-center">ACWR</th>
                <th className="py-3 px-4">Vigilance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {playerMetrics.map((player) => {
                const acwrBadge =
                  player.acwr > 1.35
                    ? 'bg-red-100 text-red-800 border-red-200'
                    : player.acwr < 0.75 && player.totalWeeklyLoad > 0
                    ? 'bg-amber-100 text-amber-800 border-amber-200'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-200';

                return (
                  <tr key={player.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 sticky left-0 bg-white z-10 border-r border-slate-100">
                      <div className="font-bold text-slate-900 whitespace-nowrap">
                        <span className="text-xs font-semibold text-slate-400 mr-1.5">
                          #{player.number}
                        </span>
                        {player.lastName.toUpperCase()} {player.firstName}
                      </div>
                      <div className="text-[11px] text-slate-400">{player.position}</div>
                    </td>

                    {player.playerEntries.map((pe) => (
                      <td key={pe.sessionId} className="py-3 px-3 text-center whitespace-nowrap">
                        {pe.entry ? (
                          <div>
                            <span className="font-extrabold text-slate-800">
                              {pe.load} u.a.
                            </span>
                            <span className="block text-[11px] text-slate-500">
                              RPE {pe.entry.rpe} • {pe.entry.duration}m
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-300">-</span>
                        )}
                      </td>
                    ))}

                    <td className="py-3 px-3 text-center bg-emerald-50/30 whitespace-nowrap">
                      <span className="font-black text-emerald-900">
                        {player.totalWeeklyLoad} u.a.
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center text-xs font-semibold text-slate-700">
                      {player.meanDaily}
                    </td>

                    <td className="py-3 px-3 text-center text-xs font-semibold text-slate-600">
                      {player.stdDev}
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span
                        className={`text-xs font-bold ${
                          player.monotony > 2.0 ? 'text-red-600' : 'text-slate-800'
                        }`}
                      >
                        {player.monotony}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center text-xs font-bold text-slate-800">
                      {player.strain}
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-extrabold border ${acwrBadge}`}
                      >
                        {player.acwr}
                      </span>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      {player.activeInjury ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
                          🩹 {player.activeInjury.zone}
                        </span>
                      ) : player.latestPainEntry ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">
                          ⚠️ Gêne {player.latestPainEntry.entry.painZone}
                        </span>
                      ) : player.acwr > 1.35 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-100 text-orange-800 text-xs font-bold">
                          📈 Surcharge aiguë
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold">
                          ✅ Optimal
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SOUS-ONGLET B : DÉTAIL D'UNE SÉANCE & PANNEAU DE CONTRÔLE COACH
// ============================================================================
function SessionDetailTab({
  session,
  players,
  entries,
  onSaveEntry,
  onDeleteEntry,
  onUpdateSession,
  onDeleteSession
}) {
  const [editingPlayerId, setEditingPlayerId] = useState(null);
  const [editRpe, setEditRpe] = useState(6);
  const [editDuration, setEditDuration] = useState(session.effectiveDuration);

  const [showSessionSettings, setShowSessionSettings] = useState(false);
  const [paramTitle, setParamTitle] = useState(session.title);
  const [paramTheme, setParamTheme] = useState(session.theme);
  const [paramDate, setParamDate] = useState(session.date);
  const [paramType, setParamType] = useState(session.type);
  const [paramTotalDuration, setParamTotalDuration] = useState(session.totalDuration || 90);
  const [paramEffectiveDuration, setParamEffectiveDuration] = useState(session.effectiveDuration);
  const [applyToAllPlayers, setApplyToAllPlayers] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setParamTitle(session.title);
    setParamTheme(session.theme);
    setParamDate(session.date);
    setParamType(session.type);
    setParamTotalDuration(session.totalDuration || 90);
    setParamEffectiveDuration(session.effectiveDuration);
    setShowSessionSettings(false);
    setConfirmDelete(false);
  }, [session]);

  const handleSaveSessionParams = (e) => {
    e.preventDefault();
    onUpdateSession(
      session.id,
      {
        title: paramTitle,
        theme: paramTheme,
        date: paramDate,
        type: paramType,
        totalDuration: Number(paramTotalDuration),
        effectiveDuration: Number(paramEffectiveDuration)
      },
      applyToAllPlayers
    );