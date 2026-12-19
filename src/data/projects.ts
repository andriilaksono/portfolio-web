import { ProjectCaseStudy } from '../types/portfolio';

export const projects: ProjectCaseStudy[] = [
  {
    id: 'multimodal-fake-news',
    slug: 'multimodal-fake-news',
    title: 'Multimodal Fake News Detection',
    shortTitle: 'Multimodal Fake News Detection',
    categories: ['Artificial Intelligence', 'Natural Language Processing', 'Computer Vision'],
    primaryCategory: 'Natural Language Processing',
    summary:
      'A multimodal classifier for Indonesian political news that fuses text (IndoBERT), images (MobileNetV3-Small), and audio (Wav2Vec2) through late fusion, boosted by semi-supervised pseudo-labeling.',
    highlightResult: '95.72% Accuracy',
    highlightContext: '+4.32 points over the text-only baseline (2nd Runner-Up)',
    technologies: ['Python', 'PyTorch', 'IndoBERT', 'MobileNetV3-Small', 'Wav2Vec2'],
    role: 'Lead ML Researcher & Developer',
    duration: '12 Weeks',
    year: 2025,
    awardBadge: '2nd Runner-Up',
    featured: true,
    visualType: 'fake-news',
    metrics: [
      {
        label: 'Multimodal Accuracy',
        value: '95.72%',
        context: 'Late fusion of IndoBERT + MobileNetV3-Small + Wav2Vec2 with pseudo-labeling',
      },
      {
        label: 'Text-Only Baseline',
        value: '91.40%',
        context: 'IndoBERT fine-tuned solely on Indonesian political news text',
      },
      {
        label: 'Fusion Gain',
        value: '+4.32 pts',
        context: 'Accuracy lift from tri-modal late fusion and semi-supervised pseudo-labeling',
      },
    ],
    problemStatement:
      'Indonesian political misinformation frequently pairs misleading claims with manipulated thumbnails or altered audio clips. Text-only classifiers miss cross-modal inconsistencies across headlines, imagery, and spoken audio.',
    objectives: [
      'Build a tri-modal pipeline tailored to Indonesian political news across text, image, and audio streams.',
      'Benchmark unimodal text and vision baselines against late fusion across three modalities.',
      'Boost generalization on unlabeled political news samples using semi-supervised pseudo-labeling.',
    ],
    datasetProcessing: {
      source: 'Indonesian political news dataset (paired text, images, and audio clips)',
      scale: 'Verified and hoax political news entries with labeled and unlabeled splits',
      preprocessing: [
        'Cleaned Indonesian text artifacts, normalized phrasing, and tokenized text using IndoBERT WordPiece.',
        'Resized paired news images to 224x224 and normalized RGB statistics for MobileNetV3-Small.',
        'Resampled audio tracks to 16 kHz waveforms for self-supervised Wav2Vec2 encoding.',
      ],
      featureEngineering: [
        'Extracted [CLS] semantic representations from fine-tuned IndoBERT.',
        'Extracted lightweight visual embeddings from MobileNetV3-Small and speech embeddings from Wav2Vec2.',
      ],
    },
    methodology: {
      overview:
        'A three-stream late-fusion classifier combines probability and feature outputs from IndoBERT (text), MobileNetV3-Small (image), and Wav2Vec2 (audio), further strengthened with high-confidence semi-supervised pseudo-labeling.',
      architectureChoices: [
        {
          name: 'IndoBERT Text Branch',
          rationale:
            'Pretrained on Indonesian corpora, capturing political terminology and local phrasing far better than generic multilingual models.',
        },
        {
          name: 'MobileNetV3-Small Vision Branch',
          rationale:
            'Delivers compact visual feature extraction without overfitting on paired political news thumbnails.',
        },
        {
          name: 'Wav2Vec2 Audio Branch + Late Fusion',
          rationale:
            'Captures vocal and acoustic cues from news audio and combines modality predictions cleanly via late fusion and pseudo-labeling.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Built modular PyTorch data loaders across text, image, and audio streams, late-fusion calibration, and semi-supervised pseudo-labeling iterations.',
      pipeline: [
        {
          step: '01',
          title: 'Tri-Modal Alignment',
          detail: 'Aligned Indonesian political news text, thumbnails, and audio tracks into stratified splits.',
          tools: ['Python', 'Pandas'],
        },
        {
          step: '02',
          title: 'Modality Feature Encoding',
          detail: 'Trained IndoBERT, MobileNetV3-Small, and Wav2Vec2 encoders across the three streams.',
          tools: ['PyTorch', 'IndoBERT', 'MobileNetV3-Small', 'Wav2Vec2'],
        },
        {
          step: '03',
          title: 'Late Fusion & Pseudo-Labeling',
          detail: 'Combined modality outputs via late fusion and expanded training coverage with high-confidence pseudo-labels.',
          tools: ['PyTorch', 'Scikit-learn'],
        },
      ],
    },
    evaluation: {
      summary:
        'Tri-modal late fusion with semi-supervised pseudo-labeling reached 95.72% accuracy, improving by +4.32 points over the 91.40% IndoBERT text-only baseline.',
      comparisonTable: [
        {
          model: 'IndoBERT (Text-Only Baseline)',
          dataset: 'Indonesian Political News Split',
          primaryMetric: '91.40% Acc',
          secondaryMetric: 'Unimodal',
          notes: 'Strong linguistic baseline; misses visual and audio context cues',
        },
        {
          model: 'IndoBERT + MobileNetV3-Small + Wav2Vec2 (Late Fusion)',
          dataset: 'Indonesian Political News Split',
          primaryMetric: '95.72% Acc',
          secondaryMetric: '+4.32 pts Lift',
          notes: 'Tri-modal late fusion boosted with semi-supervised pseudo-labeling (2nd Runner-Up)',
        },
      ],
      keyInsights: [
        'Combining visual and audio cues resolved ambiguous political claims where headlines alone sounded plausible.',
        'Semi-supervised pseudo-labeling stabilized performance across scarce labeled multimodal samples.',
      ],
    },
    challenges: [
      {
        challenge: 'Heterogeneous sampling rates and missing media across text, images, and audio',
        resolution:
          'Built aligned preprocessing validation and late-fusion aggregation so each modality contributes reliably without drowning out weaker signals.',
      },
      {
        challenge: 'Limited labeled tri-modal political news data',
        resolution:
          'Applied semi-supervised pseudo-labeling on confident predictions to expand effective training coverage.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono/streamlit-multimodal',
      demo: null,
      paper: null,
      notebook: null,
    },
  },
  {
    id: 'turbofan-rul',
    slug: 'turbofan-rul-prediction',
    title: 'Turbofan RUL Prediction',
    shortTitle: 'Turbofan RUL Prediction',
    categories: ['Machine Learning', 'Artificial Intelligence', 'Data Science'],
    primaryCategory: 'Machine Learning',
    summary:
      'A predictive maintenance study on NASA C-MAPSS comparing XGBoost with rolling features against an Attention Bi-LSTM, using SHAP and Integrated Gradients to verify that predictions follow physically meaningful sensors.',
    highlightResult: 'R² 0.864',
    highlightContext: 'NASA C-MAPSS FD001',
    technologies: ['Python', 'XGBoost', 'Attention Bi-LSTM', 'SHAP', 'Integrated Gradients'],
    role: 'Primary Researcher & Author',
    duration: '16 Weeks',
    year: 2026,
    featured: true,
    visualType: 'turbofan',
    metrics: [
      {
        label: 'XGBoost RMSE (FD001)',
        value: '13.55',
        context: 'Engineered rolling features with engine-grouped validation and no leakage',
      },
      {
        label: 'FD001 evaluation',
        value: 'R² 0.864 · NASA 392.02',
        context: 'NASA C-MAPSS FD001',
      },
      {
        label: 'Explainability Layer',
        value: 'SHAP + Integrated Gradients',
        context: 'Audits thermodynamic sensor attribution across tabular and sequence models',
      },
    ],
    problemStatement:
      'Unplanned aircraft turbofan failures carry severe safety and operational costs, while premature part replacement wastes usable lifespan. Maintenance engineers need accurate Remaining Useful Life (RUL) predictions backed by physically verifiable sensor explanations.',
    objectives: [
      'Compare XGBoost with rolling temporal features against an Attention Bi-LSTM on NASA C-MAPSS FD001.',
      'Enforce strict engine-grouped validation splits so trajectories never leak across folds.',
      'Verify sensor-level attribution with SHAP and Integrated Gradients against known physical engine wear.',
    ],
    datasetProcessing: {
      source: 'NASA C-MAPSS Turbofan Engine Degradation Simulation Dataset (FD001)',
      scale: '100 training engines & 100 test engines across 21 sensor channels + 3 operational settings',
      preprocessing: [
        'Removed zero-variance sensor channels that remain constant across single-operating-condition FD001 trajectories.',
        'Applied piecewise linear RUL clipping (max RUL = 125 cycles) to focus capacity on wear onset.',
        'Normalized active sensors using parameters fitted strictly on training engines.',
      ],
      featureEngineering: [
        'Constructed sliding-window sequence tensors for Attention Bi-LSTM temporal modeling.',
        'Derived rolling mean, rolling standard deviation, and lag delta features for XGBoost tabular modeling.',
      ],
    },
    methodology: {
      overview:
        'Controlled head-to-head benchmark comparing rolling-feature XGBoost and Attention Bi-LSTM under identical FD001 engine-grouped splits, paired with dual explainability via SHAP and Integrated Gradients.',
      architectureChoices: [
        {
          name: 'XGBoost Regressor + Rolling Features',
          rationale:
            'Fast convergence, strong tabular performance (13.55 RMSE on FD001), and exact TreeSHAP diagnostics.',
        },
        {
          name: 'Attention Bi-LSTM',
          rationale:
            'Captures bidirectional sequence dependencies across telemetry windows and highlights critical degradation cycles via attention.',
        },
        {
          name: 'SHAP + Integrated Gradients',
          rationale:
            'Cross-verifies that both models rely on physically meaningful sensors such as T30, T50, and Ps30.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Built leakage-free engine-grouped preprocessing pipelines, tuned XGBoost and Attention Bi-LSTM models, and ran dual attribution audits.',
      pipeline: [
        {
          step: '01',
          title: 'Sensor Pruning & Piecewise RUL',
          detail: 'Filtered constant channels and capped early healthy-state RUL targets at 125 cycles.',
          tools: ['Pandas', 'NumPy'],
        },
        {
          step: '02',
          title: 'XGBoost vs. Attention Bi-LSTM',
          detail: 'Trained XGBoost on rolling statistics and PyTorch Attention Bi-LSTM on temporal windows.',
          tools: ['XGBoost', 'PyTorch', 'Scikit-learn'],
        },
        {
          step: '03',
          title: 'Dual Explainability Audit',
          detail: 'Verified physical sensor attribution using SHAP for XGBoost and Integrated Gradients for Attention Bi-LSTM.',
          tools: ['SHAP', 'Integrated Gradients', 'Matplotlib'],
        },
      ],
    },
    evaluation: {
      summary:
        'XGBoost achieved 13.55 RMSE on FD001 under engine-grouped validation with no leakage. R² 0.864 and NASA Score 392.02 were reported on FD001.',
      comparisonTable: [
        {
          model: 'XGBoost (Rolling Features)',
          dataset: 'NASA C-MAPSS FD001',
          primaryMetric: '13.55 RMSE',
          secondaryMetric: 'TreeSHAP Audited',
          notes: 'Engine-grouped validation with no data leakage',
        },
        {
          model: 'Attention Bi-LSTM',
          dataset: 'NASA C-MAPSS FD001',
          primaryMetric: 'Sequence Model',
          secondaryMetric: 'Integrated Gradients',
          notes: 'Learns bidirectional temporal dynamics directly',
        },
      ],
      keyInsights: [
        'Engine-grouped validation guarantees zero trajectory leakage between training and evaluation engines.',
        'SHAP and Integrated Gradients consistently highlight thermodynamic channels (Ps30, T50, T30) aligned with turbine wear.',
      ],
    },
    challenges: [
      {
        challenge: 'Preventing temporal data leakage across engine trajectories',
        resolution:
          'Partitioned validation strictly by engine unit ID so cycles from the same engine never spanned train and validation splits.',
      },
      {
        challenge: 'Auditing black-box sequence predictions for engineering trust',
        resolution:
          'Paired TreeSHAP on XGBoost with Integrated Gradients on Attention Bi-LSTM to validate physical sensor behavior.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono/rul-prediction-turbofan-cmapss',
      demo: null,
      paper: '#research',
      notebook: 'https://github.com/andriilaksono/rul-prediction-turbofan-cmapss/tree/main/notebook',
    },
  },
  {
    id: 'face-anti-spoofing',
    slug: 'face-anti-spoofing',
    title: 'Face Anti-Spoofing System',
    shortTitle: 'Face Anti-Spoofing',
    categories: ['Computer Vision', 'Artificial Intelligence'],
    primaryCategory: 'Computer Vision',
    summary:
      'A liveness-detection pipeline that stops print and screen-replay attacks, using MTCNN alignment, multi-zoom test-time augmentation, and pseudo-labeling.',
    highlightResult: '96.76% Val Acc',
    highlightContext: '0.77257 Kaggle public leaderboard · MTCNN + Multi-Zoom TTA',
    technologies: ['Python', 'PyTorch', 'MTCNN', 'OpenCV', 'Multi-Zoom TTA'],
    role: 'Computer Vision Engineer',
    duration: '10 Weeks',
    year: 2026,
    featured: false,
    visualType: 'anti-spoofing',
    metrics: [
      {
        label: 'Validation Accuracy',
        value: '96.76%',
        context: 'Live vs. presentation attack validation with MTCNN + Multi-Zoom TTA',
      },
      {
        label: 'Kaggle Public Leaderboard',
        value: '0.77257',
        context: 'Public evaluation score strengthened by semi-supervised pseudo-labeling',
      },
      {
        label: 'Inference Strategy',
        value: 'Multi-Zoom TTA',
        context: 'Aggregates multiple crop scales around MTCNN-aligned facial landmarks',
      },
    ],
    problemStatement:
      'Standard facial recognition models can be deceived by printed photos or digital screen replays. Biometric authentication requires a dedicated liveness-detection layer sensitive to subtle spoofing cues across varied lighting and camera sensors.',
    objectives: [
      'Align faces cleanly across lighting and pose variations using MTCNN.',
      'Capture both facial micro-textures and border cues through Multi-Zoom Test Time Augmentation.',
      'Improve test generalization on unseen attack samples with pseudo-labeling.',
    ],
    datasetProcessing: {
      source: 'Kaggle biometric liveness and presentation attack dataset',
      scale: 'Live captures paired with printed photo and digital screen-replay attack samples',
      preprocessing: [
        'Detected facial bounding boxes and 5-point landmarks via MTCNN.',
        'Generated multi-zoom crops preserving both inner facial skin texture and outer screen/paper edges.',
        'Applied color and geometric augmentations during training.',
      ],
      featureEngineering: [
        'Aggregated multi-scale crop predictions during inference via Multi-Zoom Test Time Augmentation (TTA).',
      ],
    },
    methodology: {
      overview:
        'A liveness-detection pipeline pairing MTCNN face alignment with deep visual classification, Multi-Zoom Test Time Augmentation, and iterative pseudo-labeling.',
      architectureChoices: [
        {
          name: 'MTCNN Face Alignment',
          rationale:
            'Standardizes face orientation and preserves consistent spatial scaling prior to multi-zoom cropping.',
        },
        {
          name: 'Multi-Zoom Test Time Augmentation',
          rationale:
            'Evaluates tighter facial crops alongside wider border-context crops so both texture and bezel artifacts inform the final prediction.',
        },
        {
          name: 'Semi-Supervised Pseudo-Labeling',
          rationale:
            'Incorporates confident unlabeled test predictions to adapt across camera and illumination domain shifts.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Built OpenCV + MTCNN alignment preprocessing, PyTorch training with pseudo-labeling, and Multi-Zoom TTA inference.',
      pipeline: [
        {
          step: '01',
          title: 'MTCNN Face Alignment',
          detail: 'Located facial landmarks and standardized crops across all samples.',
          tools: ['OpenCV', 'MTCNN'],
        },
        {
          step: '02',
          title: 'Training & Pseudo-Labeling',
          detail: 'Trained PyTorch liveness classifier and refined decision boundaries via pseudo-labeling.',
          tools: ['PyTorch'],
        },
        {
          step: '03',
          title: 'Multi-Zoom TTA Inference',
          detail: 'Ensembled predictions across multiple zoom scales, reaching 96.76% validation accuracy and 0.77257 Kaggle public leaderboard score.',
          tools: ['PyTorch', 'NumPy'],
        },
      ],
    },
    evaluation: {
      summary:
        'Combining MTCNN alignment, Multi-Zoom TTA, and pseudo-labeling achieved 96.76% validation accuracy and a 0.77257 Kaggle public leaderboard score.',
      comparisonTable: [
        {
          model: 'Single-Crop Baseline',
          dataset: 'Validation Split (Print + Replay)',
          primaryMetric: 'Baseline',
          secondaryMetric: 'Limited Context',
          notes: 'Sensitive to tight framing that discards screen bezel or paper edges',
        },
        {
          model: 'MTCNN + Multi-Zoom TTA + Pseudo-Labeling',
          dataset: 'Validation & Kaggle Public LB',
          primaryMetric: '96.76% Val Acc',
          secondaryMetric: '0.77257 Kaggle LB',
          notes: 'Multi-zoom test-time augmentation',
        },
      ],
      keyInsights: [
        'Multi-Zoom TTA lets one pipeline inspect both skin micro-texture and peripheral paper or screen edges.',
        'Pseudo-labeling improved robustness against unseen camera sensors on the Kaggle public leaderboard.',
      ],
    },
    challenges: [
      {
        challenge: 'Domain shift across different camera sensors and ambient lighting',
        resolution:
          'Combined photometric augmentations with semi-supervised pseudo-labeling on target domain samples.',
      },
      {
        challenge: 'Balancing tight face detail against surrounding spoof artifacts',
        resolution:
          'Applied Multi-Zoom Test Time Augmentation across multiple crop ratios at inference time.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono/face-anti-spoofing-detection',
      demo: null,
      paper: null,
      notebook: 'https://github.com/andriilaksono/face-anti-spoofing-detection/tree/main/Notebook',
    },
  },
  {
    id: 'multimodal-rag',
    slug: 'multimodal-rag',
    title: 'Multimodal RAG: Bank Mandiri Annual Report',
    shortTitle: 'Multimodal RAG: Bank Mandiri',
    categories: ['Artificial Intelligence', 'Natural Language Processing'],
    primaryCategory: 'Artificial Intelligence',
    summary:
      'A retrieval system that answers questions over PDF text, tables, charts, and infographics, with vision-language parsing, multilingual embeddings, and page-level citations. Built with FastAPI, ChromaDB, and Streamlit.',
    highlightResult: 'Text + Visual Citations',
    highlightContext: 'Bank Mandiri Annual Report · FastAPI, ChromaDB & Streamlit',
    technologies: ['Python', 'FastAPI', 'ChromaDB', 'Streamlit', 'OpenRouter', 'HuggingFace'],
    role: 'AI Systems Engineer',
    duration: '8 Weeks',
    year: 2026,
    featured: true,
    visualType: 'multimodal-rag',
    metrics: [
      {
        label: 'Document Scope',
        value: 'PDF + Visuals',
        context: 'Bank Mandiri Annual Report: text, financial tables, charts, and infographics',
      },
      {
        label: 'Retrieval Stack',
        value: 'HF + ChromaDB',
        context: 'Multilingual HuggingFace embeddings indexed with page-level metadata',
      },
      {
        label: 'Service & UI',
        value: 'FastAPI + Streamlit',
        context: 'OpenRouter vision-language LLM parsing paired with traceable citations',
      },
    ],
    problemStatement:
      'Corporate annual reports such as the Bank Mandiri Annual Report store critical financial figures inside complex tables, charts, and infographics, not just plain paragraphs. Standard text-only RAG pipelines miss visual content and lose citation traceability.',
    objectives: [
      'Parse PDF paragraphs, structured financial tables, charts, and infographics using a vision-language LLM via OpenRouter.',
      'Index unified text and visual chunks in ChromaDB using multilingual HuggingFace embeddings.',
      'Deliver page-level cited answers through a FastAPI backend and an interactive Streamlit interface.',
    ],
    datasetProcessing: {
      source: 'Bank Mandiri Annual Report (multi-page corporate financial PDF)',
      scale: 'Full corporate annual report spanning narrative text, tables, charts, and infographics',
      preprocessing: [
        'Parsed PDF pages to extract raw text alongside embedded tables, charts, and infographics.',
        'Used an OpenRouter vision-language LLM to convert visual charts and infographics into structured searchable descriptions.',
      ],
      featureEngineering: [
        'Embedded chunks with multilingual HuggingFace embeddings and stored page_number and modality metadata in ChromaDB.',
      ],
    },
    methodology: {
      overview:
        'A multimodal ingestion and retrieval pipeline that extracts both narrative text and vision-language summaries of tables, charts, and infographics, indexes them in ChromaDB with multilingual HuggingFace embeddings, and serves cited answers through FastAPI and Streamlit.',
      architectureChoices: [
        {
          name: 'OpenRouter Vision-Language LLM',
          rationale:
            'Interprets financial charts, tables, and infographics so visual metrics become retrievable alongside narrative prose.',
        },
        {
          name: 'Multilingual HuggingFace Embeddings + ChromaDB',
          rationale:
            'Supports Indonesian and English corporate queries with persistent vector storage and page-level metadata.',
        },
        {
          name: 'FastAPI Backend + Streamlit Frontend',
          rationale:
            'Separates typed retrieval endpoints from an interactive document QA interface with traceable page citations.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Built PDF and vision-language ingestion pipelines, ChromaDB vector indexing with multilingual HuggingFace embeddings, FastAPI endpoints, and a Streamlit QA app.',
      pipeline: [
        {
          step: '01',
          title: 'PDF & Vision-Language Parsing',
          detail: 'Processed Bank Mandiri Annual Report pages (text, tables, charts, and infographics) with OpenRouter vision-language models.',
          tools: ['Python', 'OpenRouter'],
        },
        {
          step: '02',
          title: 'Multilingual Embedding & Indexing',
          detail: 'Encoded text and visual descriptions with multilingual HuggingFace embeddings into ChromaDB.',
          tools: ['HuggingFace', 'ChromaDB'],
        },
        {
          step: '03',
          title: 'FastAPI + Streamlit QA',
          detail: 'Served top-k retrieved context via FastAPI and surfaced page-level citations in Streamlit.',
          tools: ['FastAPI', 'Streamlit'],
        },
      ],
    },
    evaluation: {
      summary:
        'Unified retrieval across PDF text, tables, charts, and infographics eliminated blind spots on visual financial figures while keeping every answer traceable to exact page citations.',
      comparisonTable: [
        {
          model: 'Text-Only PDF RAG',
          dataset: 'Bank Mandiri Annual Report QA',
          primaryMetric: 'Misses Charts & Infographics',
          secondaryMetric: 'Partial Coverage',
          notes: 'Cannot answer questions whose figures appear inside financial charts or infographics',
        },
        {
          model: 'Multimodal RAG (Vision-Language + ChromaDB)',
          dataset: 'Bank Mandiri Annual Report QA',
          primaryMetric: 'Unified Text + Visual Recall',
          secondaryMetric: 'Page-Level Citations',
          notes: 'Retrieves text, tables, charts, and infographics with traceable sources',
        },
      ],
      keyInsights: [
        'Multilingual HuggingFace embeddings bridge Indonesian and English terminology common in Indonesian banking reports.',
        'Enforcing page-level citations keeps generated answers grounded in verifiable source pages.',
      ],
    },
    challenges: [
      {
        challenge: 'Dense multi-column financial tables and infographics lost during plain PDF text extraction',
        resolution:
          'Routed page visuals through an OpenRouter vision-language LLM to capture structured chart values and trends.',
      },
      {
        challenge: 'Cross-language queries across Indonesian and English annual report sections',
        resolution:
          'Used multilingual HuggingFace embeddings paired with strict page-level source metadata in ChromaDB.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono?tab=repositories',
      demo: null,
      paper: null,
      notebook: null,
    },
  },
  {
    id: 'rice-supply-chain',
    slug: 'rice-supply-chain-simulator',
    title: 'Rice Supply Chain Vulnerability Simulator',
    shortTitle: 'Rice Supply Chain Simulator',
    categories: ['Data Science', 'Machine Learning'],
    primaryCategory: 'Data Science',
    summary:
      'An interactive simulator that finds which regions are most exposed to rice supply shocks, combining K-Means clustering, XGBoost forecasting, and SHAP-based drivers, plus scenario-based stress tests for policy decisions.',
    highlightResult: 'Early-Warning Framework',
    highlightContext: 'K-Means · XGBoost · SHAP · 2nd Honorable Mention',
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'SHAP', 'Streamlit'],
    role: 'Data Scientist & Simulator Developer',
    duration: '8 Weeks',
    year: 2026,
    awardBadge: '2nd Honorable Mention',
    featured: false,
    visualType: 'rice-supply',
    metrics: [
      {
        label: 'Vulnerability Tiers',
        value: 'K-Means',
        context: 'Identifies which regions are most exposed to rice supply shocks',
      },
      {
        label: 'Forecast & Drivers',
        value: 'XGBoost + SHAP',
        context: 'Pairs supply/price forecasting with transparent SHAP feature drivers',
      },
      {
        label: 'Policy Stress Testing',
        value: 'Scenario Simulator',
        context: 'Early-warning diagnostic framework (2nd Honorable Mention, Jul 2026)',
      },
    ],
    problemStatement:
      'Regional rice distribution faces recurring supply shocks, seasonal harvest deficits, and price volatility. Policymakers need an early-warning diagnostic framework, not just a static forecast, to pinpoint exposed regions and stress-test supply interventions.',
    objectives: [
      'Identify regions most exposed to rice supply shocks using K-Means clustering.',
      'Build an XGBoost forecasting model explained with SHAP-based drivers.',
      'Enable scenario-based stress tests inside an interactive Streamlit tool for policy decisions.',
    ],
    datasetProcessing: {
      source: 'Regional agricultural production, distribution, and commodity price series',
      scale: 'Multi-region longitudinal dataset across seasonal harvest cycles',
      preprocessing: [
        'Imputed missing periodic reports using seasonal interpolation and standardized regional identifiers.',
        'Scaled production, stock, and demand features prior to K-Means clustering.',
      ],
      featureEngineering: [
        'Created stock-to-consumption ratios, rolling price momentum, and seasonal harvest indicators.',
      ],
    },
    methodology: {
      overview:
        'An early-warning diagnostic framework uniting K-Means vulnerability clustering, XGBoost forecasting, SHAP driver attribution, and scenario-based policy stress testing.',
      architectureChoices: [
        {
          name: 'K-Means Regional Clustering',
          rationale:
            'Segments regions into actionable vulnerability tiers exposed to supply shocks.',
        },
        {
          name: 'XGBoost + SHAP + Stress Testing',
          rationale:
            'Quantifies baseline forecasts, reveals SHAP drivers, and simulates how harvest or buffer shocks shift regional risk.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Built Scikit-learn regional clustering, XGBoost forecasting with SHAP attributions, and an interactive Streamlit policy stress-test simulator.',
      pipeline: [
        {
          step: '01',
          title: 'Vulnerability Clustering',
          detail: 'Segmented regional rice supply profiles with K-Means and silhouette validation.',
          tools: ['Scikit-learn', 'Pandas'],
        },
        {
          step: '02',
          title: 'XGBoost Forecasting & SHAP',
          detail: 'Trained XGBoost regressors on temporal holdouts and extracted SHAP supply drivers.',
          tools: ['XGBoost', 'SHAP'],
        },
        {
          step: '03',
          title: 'Scenario Stress Testing',
          detail: 'Deployed interactive stress-test levers for policy decisions in Streamlit.',
          tools: ['Streamlit', 'Matplotlib'],
        },
      ],
    },
    evaluation: {
      summary:
        'Delivered an early-warning diagnostic framework rather than a standalone forecast, earning 2nd Honorable Mention in International Data Science (Jul 2026).',
      comparisonTable: [
        {
          model: 'K-Means Segmentation',
          dataset: 'Regional Supply Indicators',
          primaryMetric: 'Vulnerability Tiers',
          secondaryMetric: 'Silhouette Validated',
          notes: 'Pinpoints regions most exposed to rice supply shocks',
        },
        {
          model: 'XGBoost + SHAP Stress Simulator',
          dataset: 'Temporal Holdout Split',
          primaryMetric: 'Forecast + Drivers',
          secondaryMetric: 'Policy Stress Tests',
          notes: 'Shows how simulated supply shocks propagate across regions',
        },
      ],
      keyInsights: [
        'Stock-to-demand ratios and seasonal harvest timing consistently drove SHAP risk scores during deficit months.',
        'Scenario stress testing turns predictive output into concrete policy levers.',
      ],
    },
    challenges: [
      {
        challenge: 'Turning raw forecasts into actionable regional policy guidance',
        resolution:
          'Added scenario-based stress tests paired with local SHAP explanations so planners can compare interventions directly.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono?tab=repositories',
      demo: null,
      paper: null,
      notebook: null,
    },
  },
  {
    id: 'aviation-ground-school-bot',
    slug: 'aviation-ground-school-bot',
    title: 'Aviation Ground School Bot',
    shortTitle: 'Aviation Ground School Bot',
    categories: ['Artificial Intelligence', 'Natural Language Processing'],
    primaryCategory: 'Natural Language Processing',
    summary:
      'A Gemini-powered study assistant that explains regulations, aerodynamics, and navigation, decodes METAR/TAF reports, and generates practice quizzes.',
    highlightResult: 'Gemini Grounded QA',
    highlightContext: 'METAR/TAF decoding · Regulations, aerodynamics & practice quizzes',
    technologies: ['Python', 'Gemini API', 'FastAPI', 'React', 'Embeddings'],
    role: 'AI Application Developer',
    duration: '6 Weeks',
    year: 2025,
    featured: false,
    visualType: 'aviation-bot',
    metrics: [
      {
        label: 'LLM Engine',
        value: 'Gemini',
        context: 'Structured aeronautical tutoring, weather decoding, and quiz generation',
      },
      {
        label: 'Domain Scope',
        value: 'Ground School',
        context: 'Regulations, aerodynamics, navigation, and METAR/TAF weather reports',
      },
      {
        label: 'Interface',
        value: 'FastAPI + Web',
        context: 'Server-side prompt orchestration with syllabus-scoped study modes',
      },
    ],
    problemStatement:
      'Pilot candidates preparing for ground school exams must synthesize dense aviation regulations, weather codes, and flight physics across thick manuals. Generic chat assistants often drift off-syllabus or mix regulatory jurisdictions.',
    objectives: [
      'Explain regulations, aerodynamics, and navigation aligned with ground school study modules.',
      'Decode METAR/TAF aviation weather reports step by step and generate practice quizzes.',
      'Enforce server-side API orchestration and structured educational formatting.',
    ],
    datasetProcessing: {
      source: 'Aviation ground school curriculum outlines and structured reference topics',
      scale: 'Modular syllabus covering regulations, aerodynamics, meteorology, and navigation',
      preprocessing: [
        'Structured study topics into clean markdown reference blocks and syllabus tags.',
      ],
      featureEngineering: [
        'Built system instruction guardrails anchoring explanations to verifiable aviation principles and formulas.',
      ],
    },
    methodology: {
      overview:
        'Server-side Gemini integration with domain-constrained system prompts, structured study modes (Explain, METAR/TAF Decode, Practice Quiz), and clear uncertainty signaling.',
      architectureChoices: [
        {
          name: 'Gemini API Server Proxy',
          rationale:
            'Keeps API credentials strictly server-side while supporting fast structured responses.',
        },
        {
          name: 'Mode-Based Pedagogical Prompting',
          rationale:
            'Separates conceptual tutoring and weather decoding from practice quiz generation for active recall.',
        },
      ],
    },
    implementation: {
      workflowSummary:
        'Developed FastAPI backend orchestration with the Gemini SDK and a responsive study interface.',
      pipeline: [
        {
          step: '01',
          title: 'Syllabus Structuring',
          detail: 'Organized ground school competencies into selectable study modules.',
          tools: ['Python'],
        },
        {
          step: '02',
          title: 'Gemini Orchestration',
          detail: 'Configured system guardrails, METAR/TAF parsers, and structured quiz outputs.',
          tools: ['Gemini API', 'FastAPI'],
        },
        {
          step: '03',
          title: 'Interactive Study UI',
          detail: 'Built distraction-free Q&A, weather decoding, and practice quiz workflows.',
          tools: ['React'],
        },
      ],
    },
    evaluation: {
      summary:
        'Topic-scoped prompting improved consistency on technical aviation calculations, practice quizzes, and METAR/TAF decoding compared to unconstrained chat.',
      comparisonTable: [
        {
          model: 'Unconstrained Prompting',
          dataset: 'Sample Ground School Queries',
          primaryMetric: 'Verbose / Off-Syllabus',
          secondaryMetric: 'Inconsistent Format',
          notes: 'Occasionally mixes regional airspace rules',
        },
        {
          model: 'Syllabus-Scoped Gemini Bot',
          dataset: 'Sample Ground School Queries',
          primaryMetric: 'Focused & Structured',
          secondaryMetric: 'Quiz & Decode Ready',
          notes: 'Consistent definitions, METAR/TAF breakdowns, and practice questions',
        },
      ],
      keyInsights: [
        'Separating explanation mode from practice-quiz mode prevents the assistant from revealing answers prematurely.',
      ],
    },
    challenges: [
      {
        challenge: 'Preventing confident hallucination on numeric regulatory minimums',
        resolution:
          'Added explicit system constraints instructing the model to flag jurisdiction-dependent limits for handbook verification.',
      },
    ],
    links: {
      github: 'https://github.com/andriilaksono/aviation-ground-school-bot',
      demo: null,
      paper: null,
      notebook: null,
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
