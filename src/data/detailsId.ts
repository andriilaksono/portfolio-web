export const detailsId: Record<string, string[]> = {
  'turbofan-rul': [
    'Kapan mesin pesawat perlu dirawat? Mengganti komponen terlalu dini menyia-nyiakan umur pakainya, sedangkan terlambat mengganti bisa mengganggu operasi.',
    'Saya menyusun urutan pembacaan sensor berdasarkan kondisi operasi. Saya membandingkan XGBoost dan Attention Bi-LSTM, lalu memeriksa pengaruh sensor dengan SHAP dan Integrated Gradients.',
    'Pada subset FD001 NASA C-MAPSS, evaluasi menghasilkan R² 0,864 dan NASA Score 392,02. Skor ini menggambarkan kinerja pada data simulasi tersebut.'
  ],
  'multimodal-fake-news': [
    'Judul berita politik dapat terlihat wajar meski gambar atau rekaman suara yang menyertainya menyesatkan. Analisis teks saja dapat melewatkan perbedaan ini.',
    'Saya mengolah teks dengan IndoBERT, gambar dengan MobileNetV3-Small, dan audio dengan Wav2Vec2. Hasil ketiga model digabungkan pada tahap akhir. Prediksi berkeyakinan tinggi digunakan sebagai label tambahan untuk pelatihan.',
    'Model gabungan mencapai akurasi 95,72% pada evaluasi proyek. Karya ini meraih juara ketiga kompetisi AI Research / Data Mining pada Oktober 2025.'
  ],
  'multimodal-rag': [
    'Informasi dalam laporan tahunan Bank Mandiri tersebar di paragraf, tabel, dan grafik. Pencarian berdasarkan kata kunci kerap melewatkan angka dalam gambar.',
    'Saya memproses dokumen dengan model bahasa dan visi melalui OpenRouter. Representasi multibahasa dari Hugging Face disimpan di ChromaDB untuk mencari bagian yang relevan dengan pertanyaan.',
    'Aplikasi Streamlit terhubung ke FastAPI dan menampilkan jawaban beserta rujukan halaman agar pembaca dapat memeriksa sumbernya.'
  ],
  'face-anti-spoofing': [
    'Sistem pengenalan wajah perlu membedakan orang yang hadir di depan kamera dari foto cetak atau video yang diputar ulang.',
    'Saya mendeteksi wajah dengan MTCNN, melatih model klasifikasi, dan menggabungkan prediksi dari beberapa tingkat perbesaran gambar. Sebagian data dilengkapi dengan label hasil prediksi model.',
    'Akurasi validasi mencapai 96,76%. Skor di papan peringkat publik Kaggle sebesar 0,77257 berasal dari evaluasi terpisah.'
  ],
  'rice-supply-chain': [
    'Gangguan pasokan benih padi dapat berdampak berbeda di setiap wilayah. Proyek ini menguji kondisi yang membuat suatu wilayah lebih rentan.',
    'Saya mengelompokkan wilayah dengan K-Means, memodelkan kerentanan dengan XGBoost, lalu menelusuri pengaruh setiap faktor menggunakan SHAP.',
    'Simulator membantu pengguna membandingkan skenario gangguan dan mengidentifikasi faktor yang perlu ditinjau. Proyek meraih 2nd Honorable Mention di International Data Science pada Juli 2026.'
  ],
  'aviation-ground-school-bot': [
    'Pelajar penerbangan perlu memahami singkatan dalam laporan cuaca serta istilah teknis dalam navigasi dan aerodinamika.',
    'Saya menggunakan Gemini untuk menjelaskan konsep penerbangan, menguraikan laporan METAR dan TAF, serta menyusun pertanyaan latihan.',
    'Pengguna dapat mempelajari istilah dan menguji pemahaman lewat kuis. Aplikasi ini ditujukan untuk latihan belajar.'
  ]
};

