import { profile } from './profile';
import { AchievementItem } from '../types/portfolio';

export const achievements: AchievementItem[] = [
  {
    id: 'rice-award',
    title: '2nd Honorable Mention, International Data Science',
    issuer: '[CONFIRM: full competition name and organizer]',
    year: 'Jul 2026',
    category: 'Award',
    summary:
      'Awarded for the Rice Seed Supply Chain Vulnerability Simulator, combining K-Means clustering, XGBoost forecasting, and SHAP with scenario-based stress testing for policy decisions.',
    credentialFocus: [
      'K-Means regional supply vulnerability segmentation',
      'XGBoost forecasting with SHAP policy driver attribution',
      'Interactive scenario-based stress testing framework',
    ],
    verificationNote: 'Case study and experimental diagnostics available in Featured Projects.',
  },
  {
    id: 'fakenews-award',
    title: '2nd Runner-Up, AI Research / Data Mining Competition',
    issuer: 'AI Research / Data Mining Competition',
    year: 'Oct 2025',
    category: 'Award',
    summary:
      'Recognized for Multimodal Fake News Detection reaching 95.72% accuracy (+4.32 points over text-only) using IndoBERT, MobileNetV3-Small, and Wav2Vec2.',
    credentialFocus: [
      'Three-modality late fusion: text, image, and audio',
      '95.72% accuracy with semi-supervised pseudo-labeling',
      'Indonesian political news misinformation benchmark',
    ],
    verificationNote: 'Architecture breakdown and fusion benchmarks available in Featured Projects.',
  },
  {
    id: 'gpa-distinction',
    title: 'Computer Science, Concentration in Big Data & Software Engineering',
    issuer: 'Universitas Amikom Yogyakarta',
    year: '2026',
    category: 'Academic',
    summary:
      `Cumulative GPA ${profile.education.gpa} with academic concentration in Big Data analytics, machine learning systems, and software engineering.`,
    credentialFocus: [
      `Cumulative GPA: ${profile.education.gpa}`,
      'Concentration: Big Data & Software Engineering',
      'Applied research in predictive maintenance and multimodal AI',
    ],
    verificationNote: 'Verified via academic transcript at Universitas Amikom Yogyakarta.',
  },
  {
    id: 'dicoding-ml',
    title: 'Machine Learning & Data Science Specialization',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    category: 'Certification',
    summary:
      'Completed intensive project-based training covering Python data wrangling, supervised and unsupervised modeling, and deep learning evaluation.',
    credentialFocus: [
      'Exploratory Data Analysis & Feature Engineering',
      'Scikit-learn & Deep Learning Model Evaluation',
      'End-to-End Interactive Analytics Deployment',
    ],
    verificationNote: 'Project-reviewed completion under Dicoding curriculum standards.',
  },
  {
    id: 'turbofan-research-milestone',
    title: 'Comparative Explainable AI Study on NASA C-MAPSS',
    issuer: 'Universitas Amikom Yogyakarta',
    year: '2026',
    category: 'Research',
    summary:
      'Research manuscript comparing XGBoost and Attention Bi-LSTM for turbofan Remaining Useful Life (RUL) prediction with SHAP and Integrated Gradients.',
    credentialFocus: [
      '13.55 RMSE on FD001 (XGBoost with rolling features)',
      'Leakage-free engine-grouped validation protocol',
      'SHAP and Integrated Gradients thermodynamic attribution',
    ],
    verificationNote: 'Full experimental methodology and study summary documented in Research & Projects.',
  },
];
