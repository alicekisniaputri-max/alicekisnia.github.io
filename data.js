/* =================================================================
   DATA.JS — INI FILE YANG KAMU EDIT
   ------------------------------------------------------------------
   Semua teks yang muncul di website ambil dari objek DATA di bawah.
   Cara pakai:
   - Ganti teks di antara tanda kutip "..." dengan teks kamu sendiri.
   - Kalau mau tambah item baru di sebuah list (misal pengalaman baru),
     copy salah satu blok { ... } yang ada, tempel di bawahnya, pisahkan
     pakai koma, lalu edit isinya.
   - Kalau mau hapus item, hapus seluruh blok { ... } miliknya (dan
     koma pemisahnya).
   - JANGAN hapus tanda kurung { } [ ] atau koma di antar item, nanti
     web-nya error. Kalau ragu, edit teks aja jangan sentuh struktur.
   ================================================================= */

const DATA = {

  // -------- bagian atas (hero) --------
  hero: {
    revDate: "Jul 2026",
    eyebrow: "Mechanical Engineer — Energy Systems & Thermal Design",
    name: "Alice Kisnia Putri",
    tagline: "Mechanical engineering graduate focused on thermal system design, optimization, and applied research — with hands-on field experience across mining, heavy equipment, and startup engineering.",
    meta: [
      { label: "Bandung, Indonesia", href: null },
      { label: "email@example.com", href: "mailto:email@example.com" },
      { label: "LinkedIn", href: "https://linkedin.com/in/username" },
      { label: "CV (PDF)", href: "#" }
    ]
  },

  // -------- about --------
  about: {
    paragraphs: [
      "Lulusan Teknik Mesin Universitas Institut Teknologi (IPK 3.35/4.00) dengan fokus pada optimisasi sistem termal, kombinasi ANN-based surrogate modeling dan Genetic Algorithm untuk inverse design pada konfigurasi sirkuit heat exchanger.",
      "Pengalaman langsung di lapangan (Freeport Indonesia, United Tractors Pandu Engineering) maupun riset akademik (Waseda University), serta membangun engineering function sebagai co-founder startup energi.",
      "Tertarik pada persoalan teknik yang konkret: sistem yang harus benar-benar bekerja di lapangan, bukan cuma di atas kertas."
    ],
    tags: ["Thermal Systems", "Machine Learning for Engineering", "Structural Design", "Energy Optimization", "R&D"]
  },

  // -------- experience --------
  experience: [
    {
      title: "Head of Engineering / Co-Founder",
      org: "Velaaris Lintas Samudera Jaya",
      date: "2025 — Present",
      scope: "Memimpin pengembangan teknis untuk solusi optimisasi energi, dari konsep sampai validasi teknis.",
      tools: "Python, MATLAB, model optimisasi energi",
      highlights: [
        "Meraih Top 3 Energy Founder di Pertamuda Seed & Scale 2025 (Pertamina)",
        "Mewakili tim sebagai national entrepreneurship representative melalui program P2MW (Kemendikbud)"
      ]
    },
    {
      title: "Research Assistant",
      org: "Waseda University",
      date: "2025",
      scope: "Riset optimisasi sistem termal berbasis AI.",
      tools: "Python, ANN, data eksperimen termal",
      highlights: [
        "Mengembangkan pendekatan berbasis AI untuk optimisasi sistem termal",
        "Kolaborasi riset lintas negara dengan tim akademik Jepang"
      ]
    },
    {
      title: "Structural Engineering R&D Intern",
      org: "United Tractors Pandu Engineering",
      date: "2024",
      scope: "Riset dan pengembangan pada desain struktural alat berat.",
      tools: "SolidWorks, ANSYS (FEA)",
      highlights: [
        "Analisis dan simulasi struktural menggunakan FEA",
        "Kontribusi pada proses R&D desain komponen struktural"
      ]
    },
    {
      title: "Millwright / Construction Engineering Intern",
      org: "Freeport Indonesia",
      date: "2023",
      scope: "Engineering support untuk konstruksi dan perawatan alat berat tambang.",
      tools: "AutoCAD, dokumentasi teknis lapangan",
      highlights: [
        "Terlibat langsung dalam proses konstruksi dan perawatan di lingkungan tambang skala besar",
        "Bekerja dengan tim multidisiplin di lapangan"
      ]
    }
  ],

  // -------- research & projects --------
  projects: [
    {
      title: "Optimisasi Konfigurasi Sirkuit Heat Exchanger",
      org: "Tugas Akhir — Teknik Mesin",
      date: "2025 — 2026",
      scope: "Menggabungkan ANN sebagai surrogate model dengan Genetic Algorithm untuk inverse design konfigurasi sirkuit heat exchanger.",
      tools: "Python, ANN, Genetic Algorithm, MATLAB",
      highlights: [
        "ANN digunakan untuk memprediksi performa termal secara cepat menggantikan simulasi konvensional",
        "GA digunakan untuk mencari konfigurasi optimal berdasarkan prediksi ANN",
        "Pendekatan diposisikan sebagai tools dalam kerangka Teknik Mesin, bukan sekadar proyek machine learning"
      ]
    },
    {
      title: "ANN Surrogate Model untuk Simulator Termal",
      org: "Proyek Riset Independen",
      date: "2026",
      scope: "Membangun model ANN berbasis Python untuk menggantikan simulator engineering yang lebih lambat.",
      tools: "Python, dataset eksperimen termal",
      highlights: [
        "Eksplorasi arsitektur ANN sebagai pengganti simulasi numerik konvensional"
      ]
    }
  ],

  // -------- achievements --------
  achievements: [
    {
      year: "2025",
      title: "Top 3 Energy Founder — Pertamuda Seed & Scale 2025",
      desc: "Kompetisi kewirausahaan energi tingkat nasional yang diselenggarakan Pertamina."
    },
    {
      year: "2025",
      title: "National Entrepreneurship Representative — P2MW",
      desc: "Program Pengembangan Mahasiswa Wirausaha, Kemendikbud."
    },
    {
      year: "2023",
      title: "Runner-up — New Venture Competition",
      desc: "Kompetisi rencana bisnis tingkat universitas."
    }
  ],

  // -------- skills --------
  skills: [
    {
      category: "Design & Simulation",
      items: ["SolidWorks", "AutoCAD", "ANSYS (FEA / Structural)"]
    },
    {
      category: "Computation",
      items: ["Python", "MATLAB", "SAP ERP"]
    },
    {
      category: "Domain",
      items: ["Thermal Systems", "Structural Analysis", "Energy Optimization", "Applied Machine Learning"]
    }
  ],

  // -------- contact / footer --------
  contact: {
    title: "Let's talk",
    subtitle: "Terbuka untuk peluang di bidang mechanical & energy engineering.",
    links: [
      { label: "Email", href: "mailto:email@example.com" },
      { label: "LinkedIn", href: "https://linkedin.com/in/username" },
      { label: "Download CV", href: "#" }
    ]
  },

  footNote: "Portfolio ini dibuat dan dikelola secara mandiri. Terakhir diperbarui Juli 2026."
};
