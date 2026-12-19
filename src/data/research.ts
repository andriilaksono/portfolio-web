import { ResearchPublication } from '../types/portfolio';

export const publications: ResearchPublication[] = [
  {
    id: 'turbofan-xai-paper',
    title:
      'Analisis Komparatif Prediksi Remaining Useful Life Mesin Turbofan Menggunakan XGBoost dan Attention Bi-LSTM Berbasis Explainable AI',
    authors: ['Andri Laksono'],
    venue: 'Computer Science Research Manuscript · Universitas Amikom Yogyakarta',
    year: 2026,
    status: '[CONFIRM: Draft / Submitted / Under Review]',
    doi: null,
    pdfUrl: null,
    relatedProjectSlug: 'turbofan-rul-prediction',
    abstract:
      'Prediksi Remaining Useful Life (RUL) pada mesin turbofan merupakan komponen krusial dalam pemeliharaan prediktif untuk mencegah kegagalan sistem yang mahal dan meningkatkan keselamatan operasional. Penelitian ini membandingkan performa regresi berbasis gradient boosting (XGBoost dengan fitur temporal bergulir) dan arsitektur deep learning sekuensial (Attention Bi-LSTM) pada dataset NASA C-MAPSS FD001, sekaligus mengintegrasikan Explainable AI menggunakan SHAP dan Integrated Gradients guna mengaudit kontribusi sensor termodinamika terhadap prediksi degradasi mesin.',
    methodology: [
      'Evaluated multivariate sensor telemetry from NASA C-MAPSS FD001 after pruning constant zero-variance channels.',
      'Formulated piecewise linear RUL targets capped at 125 operational cycles to focus model capacity on true degradation onset.',
      'Compared rolling window statistical feature engineering (XGBoost) against temporal sequence modeling (Attention Bi-LSTM) under engine-grouped validation.',
      'Applied SHAP and Integrated Gradients attribution to interpret global and cycle-specific sensor drivers (including Ps30 and T50).',
    ],
    results: [
      {
        label: 'XGBoost Benchmark (FD001)',
        value: '13.55 RMSE',
        detail: 'Achieved using rolling window telemetry features on FD001 test trajectories',
      },
      {
        label: 'Additional CV Metrics',
        value: 'R² 0.864 · NASA 392.02',
        detail: '[CONFIRM: specify whether R² 0.864 and NASA Score 392.02 belong to XGBoost or Attention Bi-LSTM]',
      },
      {
        label: 'Explainability & Validation',
        value: 'SHAP + IG · Unit-Grouped',
        detail: 'Verified physical sensor consistency with zero cross-cycle leakage across engine units',
      },
    ],
  },
];
