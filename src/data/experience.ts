import { ExperienceItem } from '../types/portfolio';

export const experiences: ExperienceItem[] = [
  {
    id: 'amikom-research',
    type: 'Research & Academic',
    organization: 'Universitas Amikom Yogyakarta',
    position: 'AI Researcher',
    period: '2025 – 2026',
    location: 'Yogyakarta, Indonesia',
    description:
      'Conducted applied machine learning and explainable AI research within the Computer Science (Concentration in Big Data & Software Engineering) program.',
    responsibilities: [
      'Benchmarked XGBoost with rolling temporal features against Attention Bi-LSTM on NASA C-MAPSS turbofan degradation datasets.',
      'Applied leakage-free engine-grouped validation and verified sensor attribution using SHAP and Integrated Gradients.',
      'Authored a comparative research manuscript covering experimental protocol, model performance, and physical error analysis.',
    ],
    achievements: [
      'Achieved 13.55 RMSE on FD001 using XGBoost with transparent SHAP sensor attribution.',
    ],
  },
  {
    id: 'idx-partners-intern',
    type: 'Internship',
    organization: 'ID/X Partners',
    position: 'Data Scientist Intern',
    period: 'Feb – Mar 2025',
    location: 'Remote',
    description:
      'Completed an end-to-end credit risk assessment pipeline from raw lending data preprocessing to final model selection.',
    responsibilities: [
      'Cleaned loan portfolio records, handled missing values and class imbalance, and engineered predictive risk features.',
      'Trained and compared multiple classification models across standard credit risk evaluation metrics.',
      'Selected the top-performing model based on held-out classification performance and business interpretability.',
    ],
    achievements: [
      'Delivered a reproducible credit risk scoring pipeline validated across comparative classification benchmarks.',
    ],
  },
  {
    id: 'applied-ai-engineering',
    type: 'Engineering',
    organization: 'Independent Projects',
    position: 'Applied AI Engineer',
    period: '2024 – 2026',
    location: 'Yogyakarta, Indonesia',
    description:
      'Built and documented end-to-end machine learning, computer vision, and retrieval-augmented systems served behind FastAPI and Streamlit.',
    responsibilities: [
      'Shipped six documented end-to-end AI systems spanning NLP, predictive maintenance, biometric vision, and multimodal RAG, including two award-winning builds.',
      'Fused IndoBERT text, MobileNetV3-Small vision, and Wav2Vec2 audio streams with late fusion and pseudo-labeling to reach 95.72% accuracy.',
      'Deployed a multimodal RAG pipeline for the Bank Mandiri Annual Report with FastAPI, ChromaDB, multilingual HuggingFace embeddings, and Streamlit.',
    ],
    achievements: [
      'Delivered six complete AI/ML case studies, earning 2nd Runner-Up (2025) and 2nd Honorable Mention (2026).',
    ],
  },
  {
    id: 'dicoding-program',
    type: 'Training Program',
    organization: 'Dicoding Indonesia',
    position: 'Machine Learning & Data Science Cohort',
    period: '2024',
    location: 'Remote · Intensive Training',
    description:
      'Completed structured, project-graded training focused on Python data engineering, supervised and unsupervised learning, deep learning, and model deployment.',
    responsibilities: [
      'Executed exploratory data analysis, feature preprocessing, and classical ML modeling with Scikit-learn and Pandas.',
      'Trained image classification and sequence deep learning models in PyTorch and TensorFlow with reproducible evaluation notebooks.',
      'Built interactive analytical dashboards and submission pipelines passing automated code review criteria.',
    ],
    achievements: [
      'Completed core Data Science and Machine Learning curriculum tracks with verified project submissions.',
    ],
  },
];
