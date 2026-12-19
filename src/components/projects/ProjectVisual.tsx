import { ProjectCaseStudy } from '../../types/portfolio';

interface ProjectVisualProps {
  type: ProjectCaseStudy['visualType'];
  title: string;
}

export function ProjectVisual({ type, title }: ProjectVisualProps) {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#0F172A]"
      role="img"
      aria-label={`Technical architecture diagram for ${title}`}
    >
      {/* Subtle architectural grid background */}
      <svg
        className="h-full w-full text-[#111827] dark:text-[#F8FAFC]"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${type}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${type})`} />

        {type === 'fake-news' && (
          <g>
            {/* Text branch */}
            <rect x="32" y="34" width="136" height="52" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="44" y="54" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">TEXT STREAM</text>
            <text x="44" y="73" fill="currentColor" fontSize="12" fontWeight="600">IndoBERT</text>

            {/* Vision branch */}
            <rect x="32" y="102" width="136" height="52" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="44" y="122" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">IMAGE STREAM</text>
            <text x="44" y="141" fill="currentColor" fontSize="12" fontWeight="600">MobileNetV3-Small</text>

            {/* Audio branch */}
            <rect x="32" y="170" width="136" height="52" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="44" y="190" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">AUDIO STREAM</text>
            <text x="44" y="209" fill="currentColor" fontSize="12" fontWeight="600">Wav2Vec2</text>

            {/* Connectors */}
            <path d="M168 60 L216 128" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M168 128 L216 128" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M168 196 L216 128" stroke="#2563EB" strokeWidth="1.5" />

            {/* Fusion Node */}
            <rect x="216" y="84" width="152" height="88" rx="8" fill="#2563EB" fillOpacity="0.08" stroke="#2563EB" strokeWidth="1.4" />
            <text x="230" y="108" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">LATE FUSION</text>
            <text x="230" y="132" fill="currentColor" fontSize="16" fontWeight="700">95.72% Acc</text>
            <text x="230" y="154" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Pseudo-Labeling</text>

            {/* Footer bar */}
            <line x1="32" y1="248" x2="368" y2="248" stroke="#CBD5E1" strokeOpacity="0.5" />
            <text x="32" y="270" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Text baseline: 91.40% → Tri-modal gain: +4.32 pts</text>
          </g>
        )}

        {type === 'turbofan' && (
          <g>
            {/* Axis */}
            <line x1="44" y1="220" x2="364" y2="220" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="44" y1="48" x2="44" y2="220" stroke="#94A3B8" strokeWidth="1.2" />

            {/* Piecewise RUL cap line */}
            <path d="M 44 82 L 154 82 L 348 212" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Prediction curve */}
            <path
              d="M 44 86 C 95 84, 130 85, 158 88 C 210 112, 275 162, 348 210"
              stroke="#2563EB"
              strokeWidth="2.5"
              fill="none"
            />
            <circle cx="158" cy="88" r="4" fill="#2563EB" />
            <circle cx="268" cy="158" r="4" fill="#2563EB" />

            {/* Metric box */}
            <rect x="200" y="42" width="164" height="62" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="214" y="64" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">FD001 · XGBOOST</text>
            <text x="214" y="88" fill="currentColor" fontSize="16" fontWeight="700">13.55 RMSE</text>

            <text x="44" y="246" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">XGBoost vs. Attention Bi-LSTM · No Leakage</text>
            <text x="44" y="266" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Verified via SHAP &amp; Integrated Gradients</text>
          </g>
        )}

        {type === 'anti-spoofing' && (
          <g>
            {/* Camera frame */}
            <rect x="36" y="46" width="136" height="164" rx="10" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            {/* Face bounding box */}
            <rect x="64" y="74" width="80" height="96" rx="6" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="92" cy="110" r="3" fill="#2563EB" />
            <circle cx="116" cy="110" r="3" fill="#2563EB" />
            <path d="M 94 134 Q 104 142 114 134" stroke="#2563EB" strokeWidth="1.5" fill="none" />
            <text x="52" y="194" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">MTCNN Alignment</text>

            {/* Arrow */}
            <path d="M 176 128 L 214 128" stroke="#2563EB" strokeWidth="1.6" />
            <path d="M 208 123 L 216 128 L 208 133" stroke="#2563EB" strokeWidth="1.6" fill="none" />

            {/* Multi-Zoom TTA & Results block */}
            <rect x="220" y="64" width="144" height="128" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#2563EB" strokeWidth="1.3" />
            <text x="234" y="90" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">MULTI-ZOOM TTA</text>
            <text x="234" y="114" fill="currentColor" fontSize="15" fontWeight="700">96.76% Val Acc</text>
            <text x="234" y="134" fill="#64748B" fontSize="10.5" fontFamily="JetBrains Mono, monospace">0.77257 Kaggle LB</text>
            <line x1="234" y1="148" x2="348" y2="148" stroke="#CBD5E1" strokeOpacity="0.6" />
            <text x="234" y="168" fill="currentColor" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Pseudo-Labeling</text>

            <text x="36" y="256" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Liveness Detection · Print &amp; Screen-Replay Defense</text>
          </g>
        )}

        {type === 'multimodal-rag' && (
          <g>
            {/* Docs */}
            <rect x="32" y="54" width="96" height="58" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="42" y="78" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ANNUAL REPORT</text>
            <text x="42" y="97" fill="currentColor" fontSize="11.5" fontWeight="600">PDF + Charts</text>

            {/* Vector DB */}
            <rect x="156" y="54" width="96" height="58" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#2563EB" strokeWidth="1.3" />
            <text x="166" y="78" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">HF EMBEDDINGS</text>
            <text x="166" y="97" fill="currentColor" fontSize="11.5" fontWeight="600">ChromaDB</text>

            {/* LLM */}
            <rect x="280" y="54" width="88" height="58" rx="8" fill="#2563EB" fillOpacity="0.08" stroke="#2563EB" strokeWidth="1.3" />
            <text x="290" y="78" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">VISION LLM</text>
            <text x="290" y="97" fill="currentColor" fontSize="11.5" fontWeight="600">OpenRouter</text>

            <path d="M 128 83 L 156 83" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M 252 83 L 280 83" stroke="#2563EB" strokeWidth="1.5" />

            {/* FastAPI + Streamlit response card */}
            <rect x="32" y="142" width="336" height="82" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="48" y="168" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">FASTAPI + STREAMLIT · PAGE CITATIONS</text>
            <text x="48" y="190" fill="currentColor" fontSize="12" fontWeight="600">Bank Mandiri Annual Report Retrieval</text>
            <text x="48" y="208" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">text · tables · charts · infographics</text>

            <text x="32" y="262" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Unified Text &amp; Visual Retrieval With Traceable Sources</text>
          </g>
        )}

        {type === 'rice-supply' && (
          <g>
            {/* Cluster scatter */}
            <rect x="32" y="48" width="158" height="162" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="46" y="70" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">K-MEANS CLUSTERS</text>
            <circle cx="76" cy="112" r="18" fill="#2563EB" fillOpacity="0.14" stroke="#2563EB" />
            <circle cx="72" cy="108" r="3" fill="#2563EB" />
            <circle cx="82" cy="116" r="3" fill="#2563EB" />

            <circle cx="136" cy="138" r="22" fill="#64748B" fillOpacity="0.15" stroke="#64748B" />
            <circle cx="132" cy="134" r="3" fill="#64748B" />
            <circle cx="144" cy="142" r="3" fill="#64748B" />

            <circle cx="96" cy="174" r="14" fill="#0EA5E9" fillOpacity="0.15" stroke="#0EA5E9" />
            <circle cx="96" cy="174" r="3" fill="#0EA5E9" />

            {/* SHAP horizontal bars */}
            <rect x="208" y="48" width="160" height="162" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="222" y="70" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">XGBOOST + SHAP</text>
            <rect x="222" y="92" width="112" height="14" rx="3" fill="#2563EB" />
            <rect x="222" y="120" width="84" height="14" rx="3" fill="#2563EB" fillOpacity="0.72" />
            <rect x="222" y="148" width="60" height="14" rx="3" fill="#2563EB" fillOpacity="0.45" />
            <rect x="222" y="176" width="42" height="14" rx="3" fill="#94A3B8" fillOpacity="0.5" />

            <text x="32" y="252" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Early-Warning Diagnostics &amp; Policy Stress Tests</text>
          </g>
        )}

        {type === 'aviation-bot' && (
          <g>
            {/* Syllabus modules */}
            <rect x="32" y="52" width="128" height="160" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="46" y="76" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">SYLLABUS SCOPE</text>
            <text x="46" y="102" fill="currentColor" fontSize="12" fontWeight="600">Aerodynamics</text>
            <text x="46" y="128" fill="currentColor" fontSize="12" fontWeight="600">METAR / TAF</text>
            <text x="46" y="154" fill="currentColor" fontSize="12" fontWeight="600">Regulations</text>
            <text x="46" y="180" fill="currentColor" fontSize="12" fontWeight="600">Navigation</text>

            {/* Connector */}
            <path d="M 160 132 L 194 132" stroke="#2563EB" strokeWidth="1.5" />

            {/* Gemini Tutor Output */}
            <rect x="194" y="52" width="174" height="160" rx="8" fill="#FFFFFF" className="dark:fill-[#1E293B]" stroke="#2563EB" strokeWidth="1.3" />
            <text x="208" y="76" fill="#2563EB" fontSize="10" fontFamily="JetBrains Mono, monospace">GEMINI TUTOR</text>
            <text x="208" y="102" fill="currentColor" fontSize="12" fontWeight="600">Explain · Quiz · Decode</text>
            <line x1="208" y1="116" x2="352" y2="116" stroke="#CBD5E1" strokeOpacity="0.5" />
            <text x="208" y="138" fill="#64748B" fontSize="11">METAR WIII 080100Z</text>
            <text x="208" y="156" fill="#64748B" fontSize="11">Wind 120° at 08 kt</text>
            <text x="208" y="174" fill="#64748B" fontSize="11">Visibility &gt; 10 km · FEW020</text>

            <text x="32" y="254" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Gemini Ground School Study &amp; Quiz Assistant</text>
          </g>
        )}
      </svg>
    </div>
  );
}
