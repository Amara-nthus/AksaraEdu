import { useState, useEffect, useMemo } from 'react'
import { 
  GraduationCap, 
  BookOpen, 
  BookmarkCheck, 
  Bell, 
  User, 
  Award, 
  LogOut, 
  Search, 
  Bookmark, 
  Flame, 
  CheckCircle2, 
  Zap, 
  Compass, 
  Info, 
  X, 
  PlayCircle, 
  FolderOpen, 
  RotateCcw, 
  ArrowRight, 
  HelpCircle, 
  CheckSquare, 
  Square 
} from 'lucide-react'

// DB: Mock Study Materials
const materialsDatabase = [
  {
    id: 'utbk-1',
    category: 'UTBK',
    title: 'Penalaran Matematika',
    description: 'Mengukur kemampuan berpikir menggunakan konsep, prosedur, fakta, dan alat matematika untuk menyelesaikan masalah kontekstual.',
    lessonsCount: 15,
    progress: 75,
    difficulty: 'Sulit',
    timeStudy: '12 Jam',
    syllabus: [
      { title: 'Persamaan & Pertidaksamaan Aljabar', completed: true },
      { title: 'Logika Geometri & Analisis Ruang', completed: true },
      { title: 'Statistika, Peluang & Kombinatorika', completed: false },
      { title: 'Pemodelan Fungsi Matematika Terapan', completed: false }
    ]
  },
  {
    id: 'utbk-2',
    category: 'UTBK',
    title: 'Kemampuan Penalaran Umum',
    description: 'Menguji kemampuan memecahkan masalah baru dengan logika induktif, deduktif, serta analisis kuantitatif secara cepat.',
    lessonsCount: 20,
    progress: 90,
    difficulty: 'Sedang',
    timeStudy: '18 Jam',
    syllabus: [
      { title: 'Penalaran Induktif & Pola Bilangan', completed: true },
      { title: 'Penalaran Deduktif & Silogisme', completed: true },
      { title: 'Penalaran Kuantitatif & Logika Grafik', completed: true },
      { title: 'Analisis Informasi & Inferensi Logis', completed: false }
    ]
  },
  {
    id: 'utbk-3',
    category: 'UTBK',
    title: 'Pengetahuan & Pemahaman Umum',
    description: 'Mengukur kemampuan memahami konsep-konsep umum terkait sejarah, bahasa, sosial, dan dinamika global kontemporer.',
    lessonsCount: 12,
    progress: 40,
    difficulty: 'Mudah',
    timeStudy: '6 Jam',
    syllabus: [
      { title: 'Kosakata Baku & Makna Kata Kontekstual', completed: true },
      { title: 'Hubungan Antarparagraf & Kohesi Teks', completed: false },
      { title: 'Analisis Sudut Pandang Penulis', completed: false },
      { title: 'Pemahaman Gagasan Utama & Ide Pokok', completed: false }
    ]
  },
  {
    id: 'utbk-4',
    category: 'UTBK',
    title: 'Literasi dalam Bahasa Indonesia',
    description: 'Menganalisis, mengevaluasi, dan menyimpulkan berbagai teks bacaan kompleks dalam lingkup bahasa nasional akademik.',
    lessonsCount: 18,
    progress: 60,
    difficulty: 'Sedang',
    timeStudy: '10 Jam',
    syllabus: [
      { title: 'Evaluasi Argumen dalam Teks Opini', completed: true },
      { title: 'Penyimpulan Simpulan Logis & Implisit', completed: true },
      { title: 'Strukturasi Paragraf & Diksi Kompleks', completed: false },
      { title: 'Analisis Kontras & Perbandingan Dua Teks', completed: false }
    ]
  },
  {
    id: 'utbk-5',
    category: 'UTBK',
    title: 'Literasi dalam Bahasa Inggris',
    description: 'Mengukur kemampuan menganalisis argumen, gagasan utama, dan detail penulisan teks berbahasa Inggris akademik.',
    lessonsCount: 16,
    progress: 30,
    difficulty: 'Sedang',
    timeStudy: '8 Jam',
    syllabus: [
      { title: 'Determining Main Ideas & Author’s Purpose', completed: true },
      { title: 'Making Inferences & Drawing Conclusions', completed: false },
      { title: 'Vocabulary in Context & Synonyms', completed: false },
      { title: 'Fact vs. Opinion and Text Structure', completed: false }
    ]
  },
  {
    id: 'utbk-6',
    category: 'UTBK',
    title: 'Pemahaman Bacaan & Menulis',
    description: 'Menguji keterampilan tata bahasa baku Indonesia, pembentukan kalimat efektif, struktur paragraf, dan ejaan formal PUEBI.',
    lessonsCount: 22,
    progress: 85,
    difficulty: 'Sedang',
    timeStudy: '14 Jam',
    syllabus: [
      { title: 'Ejaan Baku & Tanda Baca (PUEBI/PBI)', completed: true },
      { title: 'Efektivitas Kalimat & Struktur Sintaksis', completed: true },
      { title: 'Penggabungan Kalimat & Kata Penghubung', completed: true },
      { title: 'Penyuntingan Wacana & Paragraf Rumpang', completed: false }
    ]
  },
  // TKA SMP
  {
    id: 'tka-smp-1',
    category: 'TKA',
    subCategory: 'SMP',
    title: 'Matematika Dasar SMP',
    description: 'Pembahasan kurikulum lengkap SMP: Aljabar Linier, Teorema Pythagoras, Aritmatika Sosial, dan Peluang Statistika dasar.',
    lessonsCount: 10,
    progress: 95,
    difficulty: 'Sedang',
    timeStudy: '6 Jam',
    syllabus: [
      { title: 'Operasi Bilangan Bulat & Pecahan', completed: true },
      { title: 'Aljabar Sederhana & Fungsi Linier', completed: true },
      { title: 'Geometri Datar & Teorema Pythagoras', completed: true },
      { title: 'Aritmatika Sosial & Persentase Untung-Rugi', completed: false }
    ]
  },
  {
    id: 'tka-smp-2',
    category: 'TKA',
    subCategory: 'SMP',
    title: 'IPA Terpadu SMP',
    description: 'Pengenalan materi sains dasar gabungan Fisika Mekanika, Biologi Ekosistem, Klasifikasi Makhluk Hidup, serta Kimia Lingkungan.',
    lessonsCount: 14,
    progress: 80,
    difficulty: 'Sulit',
    timeStudy: '10 Jam',
    syllabus: [
      { title: 'Pengukuran, Besaran, & Satuan Fisika', completed: true },
      { title: 'Klasifikasi Makhluk Hidup & Sel', completed: true },
      { title: 'Zat Aditif, Adiktif & Kimia Rumah Tangga', completed: true },
      { title: 'Gaya, Usaha & Pesawat Sederhana', completed: false }
    ]
  },
  {
    id: 'tka-smp-3',
    category: 'TKA',
    subCategory: 'SMP',
    title: 'IPS Terpadu SMP',
    description: 'Pembahasan mendalam sejarah Nusantara kolonial, dinamika geografi fisik kepulauan Indonesia, serta sosiologi dasar interaksi sosial.',
    lessonsCount: 12,
    progress: 50,
    difficulty: 'Mudah',
    timeStudy: '5 Jam',
    syllabus: [
      { title: 'Kondisi Geografis & Potensi Alam Indonesia', completed: true },
      { title: 'Interaksi Sosial & Lembaga Kemasyarakatan', completed: true },
      { title: 'Masa Kolonial Barat & Perjuangan Bangsa', completed: false },
      { title: 'Kegiatan Ekonomi & Pemenuhan Kebutuhan', completed: false }
    ]
  },
  {
    id: 'tka-smp-4',
    category: 'TKA',
    subCategory: 'SMP',
    title: 'Bahasa Indonesia SMP',
    description: 'Struktur wacana laporan percobaan, eksposisi argumentatif, ulasan literatur, dan penyusunan cerpen yang baik dan menarik.',
    lessonsCount: 8,
    progress: 85,
    difficulty: 'Mudah',
    timeStudy: '4 Jam',
    syllabus: [
      { title: 'Menganalisis Informasi Teks Laporan', completed: true },
      { title: 'Menyimpulkan Tujuan, Bahan & Langkah Kerja', completed: true },
      { title: 'Menyunting Kebahasaan Kalimat Efektif', completed: true },
      { title: 'Strukturasi Alur Plot Cerita Pendek', completed: false }
    ]
  },
  // TKA SMA - SAINTEK
  {
    id: 'tka-sma-1',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Saintek',
    title: 'Fisika Eksakta SMA',
    description: 'Membahas pemecahan kalkulasi analitis Kinematika Gerak, Dinamika Newton, Termodinamika, Listrik AC-DC, hingga konsep relativitas.',
    lessonsCount: 16,
    progress: 25,
    difficulty: 'Sulit',
    timeStudy: '14 Jam',
    syllabus: [
      { title: 'Kinematika Gerak Lurus & Melingkar', completed: true },
      { title: 'Hukum Newton & Gaya Gravitasi', completed: false },
      { title: 'Usaha, Energi & Momentum Linear', completed: false },
      { title: 'Termodinamika & Teori Kinetik Gas', completed: false }
    ]
  },
  {
    id: 'tka-sma-2',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Saintek',
    title: 'Kimia Analitis SMA',
    description: 'Menguasai Struktur Atom, Stoikiometri Reaksi, Larutan Asam-Basa, Kimia Organik rantai karbon, dan materi sel elektrokimia.',
    lessonsCount: 15,
    progress: 45,
    difficulty: 'Sulit',
    timeStudy: '12 Jam',
    syllabus: [
      { title: 'Struktur Atom & Sistem Periodik Unsur', completed: true },
      { title: 'Ikatan Kimia & Bentuk Molekul', completed: true },
      { title: 'Stoikiometri & Hukum-Hukum Dasar Kimia', completed: false },
      { title: 'Termokimia & Entalpi Reaksi', completed: false }
    ]
  },
  {
    id: 'tka-sma-3',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Saintek',
    title: 'Biologi Seluler & Ekologi',
    description: 'Eksplorasi rinci mengenai kerja organel seluler hewan-tumbuhan, metabolisme enzim, genetika DNA, mutasi, dan struktur ekosistem.',
    lessonsCount: 18,
    progress: 65,
    difficulty: 'Sedang',
    timeStudy: '9 Jam',
    syllabus: [
      { title: 'Sel: Struktur, Organel & Transportasi Membran', completed: true },
      { title: 'Metabolisme: Enzim, Respirasi & Fotosintesis', completed: true },
      { title: 'Genetika: DNA, RNA & Sintesis Protein', completed: false },
      { title: 'Pembelahan Sel & Pewarisan Sifat Mendel', completed: false }
    ]
  },
  // TKA SMA - SOSHUM
  {
    id: 'tka-sma-4',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Soshum',
    title: 'Sejarah Peradaban SMA',
    description: 'Kajian kronologis sejarah kebudayaan klasik dunia, era penjajahan Hindia Belanda, kebangkitan nasional, hingga tatanan politik global.',
    lessonsCount: 12,
    progress: 70,
    difficulty: 'Sedang',
    timeStudy: '8 Jam',
    syllabus: [
      { title: 'Metodologi Penelitian Sejarah & Sumber Sejarah', completed: true },
      { title: 'Peradaban Kuno Dunia & Pengaruhnya di Indonesia', completed: true },
      { title: 'Lahirnya Nasionalisme & Sumpah Pemuda', completed: true },
      { title: 'Dampak Perang Dunia I & II Terhadap Asia Tenggara', completed: false }
    ]
  },
  {
    id: 'tka-sma-5',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Soshum',
    title: 'Geografi Spasial SMA',
    description: 'Mempelajari konsep dinamika planet Bumi, biosfer, klimatologi cuaca, pemetaan kartografi udara, dan penerapan SIG daerah.',
    lessonsCount: 10,
    progress: 55,
    difficulty: 'Sedang',
    timeStudy: '7 Jam',
    syllabus: [
      { title: 'Konsep Esensial Geografi & Pendekatan Geografi', completed: true },
      { title: 'Dinamika Litosfer & Dampaknya Bagi Kehidupan', completed: true },
      { title: 'Klimatologi: Unsur Cuaca & Klasifikasi Iklim', completed: false },
      { title: 'Penginderaan Jauh & Sistem Informasi Geografis', completed: false }
    ]
  },
  {
    id: 'tka-sma-6',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Soshum',
    title: 'Sosiologi & Dinamika Sosial',
    description: 'Menganalisis perilaku kelompok masyarakat, penyimpangan sosial, stratifikasi struktur sosial, hingga resolusi konflik komunitas.',
    lessonsCount: 14,
    progress: 80,
    difficulty: 'Mudah',
    timeStudy: '10 Jam',
    syllabus: [
      { title: 'Sosiologi Sebagai Ilmu & Objek Kajian Sosial', completed: true },
      { title: 'Tindakan Sosial, Interaksi Sosial, & Hubungan Sosial', completed: true },
      { title: 'Sosialisasi & Pembentukan Kepribadian', completed: true },
      { title: 'Perilaku Menyimpang & Pengendalian Sosial', completed: false }
    ]
  },
  {
    id: 'tka-sma-7',
    category: 'TKA',
    subCategory: 'SMA',
    group: 'Soshum',
    title: 'Ekonomi Makro & Mikro SMA',
    description: 'Konsep dasar siklus ekonomi pasar, elastisitas harga, kebijakan bank sentral (moneter), laporan keuangan, serta perdagangan dunia.',
    lessonsCount: 12,
    progress: 35,
    difficulty: 'Sulit',
    timeStudy: '8 Jam',
    syllabus: [
      { title: 'Masalah Ekonomi & Mekanisme Pasar (Permintaan/Penawaran)', completed: true },
      { title: 'Perilaku Konsumen-Produsen & Teori Produksi', completed: false },
      { title: 'Kebijakan Fiskal, Kebijakan Moneter, & Inflasi', completed: false },
      { title: 'Akuntansi Perusahaan Dagang & Jasa', completed: false }
    ]
  }
];

// DB: Mock Quiz Questions Database
const quizQuestions = [
  {
    id: 1,
    question: "Sebuah tangki air memiliki dua pipa. Pipa A mengisi tangki secara penuh dalam 4 jam, sedangkan Pipa B mengosongkannya dalam 6 jam. Jika kedua pipa dibuka bersamaan dari kondisi tangki kosong, berapa lama tangki tersebut akan terisi penuh?",
    options: [
      "10 jam penuh",
      "12 jam penuh",
      "15 jam penuh",
      "24 jam penuh"
    ],
    correctIndex: 1,
    explanation: "Pipa A mengisi (kecepatan +1/4 bagian/jam), Pipa B mengosongkan (kecepatan -1/6 bagian/jam). Kecepatan bersama = 1/4 - 1/6 = 3/12 - 2/12 = 1/12 bagian/jam. Maka tangki akan penuh dalam 12 jam."
  },
  {
    id: 2,
    question: "Premis 1: Semua mahasiswa tingkat akhir wajib lulus ujian komprehensif. Premis 2: Sebagian mahasiswa tingkat akhir mendapat predikat Cum Laude. Kesimpulan yang sah dan logis dari premis di atas adalah...",
    options: [
      "Semua yang mendapat predikat Cum Laude lulus ujian komprehensif",
      "Sebagian mahasiswa yang lulus ujian komprehensif mendapat predikat Cum Laude",
      "Semua mahasiswa tingkat akhir mendapat predikat Cum Laude dan lulus",
      "Mahasiswa yang tidak mendapat Cum Laude tidak lulus komprehensif"
    ],
    correctIndex: 1,
    explanation: "Karena 'Semua mahasiswa tingkat akhir lulus komprehensif' dan 'Sebagian mahasiswa tingkat akhir mendapat Cum Laude', maka bagian mahasiswa tingkat akhir yang berpredikat Cum Laude tersebut pasti berada di antara mereka yang lulus komprehensif."
  },
  {
    id: 3,
    question: "Berdasarkan pedoman umum ejaan bahasa Indonesia yang disempurnakan (PUEBI/EYD), manakah kelompok deret kata serapan asing di bawah ini yang semuanya ditulis secara baku dan benar?",
    options: [
      "Aktifitas, Analisa, Praktek",
      "Aktivitas, Analisis, Praktik",
      "Aktivitet, Analisa, Praktek",
      "Aktifitas, Analisis, Praktik"
    ],
    correctIndex: 1,
    explanation: "Kata baku yang tepat diserap dari bahasa asing ke bahasa Indonesia menurut KBBI adalah 'aktivitas' (bukan aktifitas), 'analisis' (bukan analisa), dan 'praktik' (bukan praktek)."
  }
];

// DB: Universities Admissions probability configurations
const universitiesDb = [
  { name: 'Universitas Indonesia (UI)', code: 'Depok', baseCutoff: 710, color: 'bg-amber-400' },
  { name: 'Institut Teknologi Bandung (ITB)', code: 'Bandung', baseCutoff: 735, color: 'bg-blue-600' },
  { name: 'Universitas Gadjah Mada (UGM)', code: 'Yogyakarta', baseCutoff: 705, color: 'bg-emerald-600' },
  { name: 'Institut Teknologi Sepuluh Nopember (ITS)', code: 'Surabaya', baseCutoff: 675, color: 'bg-cyan-600' },
  { name: 'Universitas Airlangga (UNAIR)', code: 'Surabaya', baseCutoff: 655, color: 'bg-sky-500' },
  { name: 'Universitas Diponegoro (UNDIP)', code: 'Semarang', baseCutoff: 635, color: 'bg-indigo-700' }
];

export default function App() {
  // Navigation Tabs States
  const [activeTab, setActiveTab] = useState('UTBK') // UTBK | TKA
  const [tkaSubTab, setTkaSubTab] = useState('SMP')  // SMP | SMA
  const [tkaSmaFilter, setTkaSmaFilter] = useState('Semua') // Semua | Saintek | Soshum

  // Search, Bookmarks, and Filters States
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set())
  const [showOnlyBookmarked, setShowOnlyBookmarked] = useState(false)

  // University admissions estimator state
  const [scoreGoal, setScoreGoal] = useState(720)

  // Quiz state machine
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelected, setQuizSelected] = useState(null)
  const [quizChecked, setQuizChecked] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [quizScore, setQuizScore] = useState(0)

  // Modal active material details
  const [selectedMaterial, setSelectedMaterial] = useState(null)

  // Notification feedback state
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  // Trigger temporary notification
  const triggerToast = (msg) => {
    setToastMessage(msg)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  // Load bookmarks on mount
  useEffect(() => {
    const stored = localStorage.getItem('aksara_react_bookmarks')
    if (stored) {
      try {
        setBookmarkedIds(new Set(JSON.parse(stored)))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  // Save bookmarks when updated
  const toggleBookmark = (id, e) => {
    e.stopPropagation()
    const next = new Set(bookmarkedIds)
    let msg = ""
    if (next.has(id)) {
      next.delete(id)
      msg = "Materi dihapus dari bookmark!"
    } else {
      next.add(id)
      msg = "Materi berhasil disimpan ke bookmark!"
    }
    setBookmarkedIds(next)
    localStorage.setItem('aksara_react_bookmarks', JSON.stringify(Array.from(next)))
    triggerToast(msg)
  }

  // Reset all active filters
  const resetFilters = () => {
    setSearchQuery('')
    setShowOnlyBookmarked(false)
  }

  // Entirely computed visible items
  const visibleMaterials = useMemo(() => {
    return materialsDatabase.filter(item => {
      // Primary split checks
      if (item.category !== activeTab) return false

      // Secondary split checks
      if (activeTab === 'TKA') {
        if (item.subCategory !== tkaSubTab) return false
        if (tkaSubTab === 'SMA' && tkaSmaFilter !== 'Semua') {
          if (item.group !== tkaSmaFilter) return false
        }
      }

      // Bookmark toggle check
      if (showOnlyBookmarked && !bookmarkedIds.has(item.id)) return false

      // Search query regex-matching
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const titleMatch = item.title.toLowerCase().includes(query)
        const descMatch = item.description.toLowerCase().includes(query)
        if (!titleMatch && !descMatch) return false
      }

      return true
    })
  }, [activeTab, tkaSubTab, tkaSmaFilter, showOnlyBookmarked, bookmarkedIds, searchQuery])

  // University probability estimates
  const universityEstimates = useMemo(() => {
    return universitiesDb.map(uni => {
      const diff = scoreGoal - uni.baseCutoff
      let chance = 0
      if (diff >= 30) {
        chance = 95 + Math.min(4, diff - 30)
      } else if (diff >= 0) {
        chance = 65 + (diff * 1.5)
      } else {
        chance = Math.max(5, 60 + (diff * 2.2))
      }
      const roundedChance = Math.round(Math.min(99, Math.max(2, chance)))
      
      let status = "Ketat"
      let colorClass = "bg-coral text-coral bg-coral/10 border-coral/20"
      let barColor = "bg-coral"
      
      if (roundedChance >= 75) {
        status = "Aman"
        colorClass = "text-sage bg-sage/10 border-sage/20"
        barColor = "bg-sage"
      } else if (roundedChance >= 45) {
        status = "Sedang"
        colorClass = "text-sky bg-sky/10 border-sky/20"
        barColor = "bg-sky"
      }

      return { ...uni, chance: roundedChance, status, colorClass, barColor }
    })
  }, [scoreGoal])

  // Target score descriptions
  const scoreBadgeDetails = useMemo(() => {
    if (scoreGoal < 550) {
      return { text: "Rata-rata Menengah", color: "text-slate-400" }
    } else if (scoreGoal < 650) {
      return { text: "Kompetitif Wilayah", color: "text-sage" }
    } else if (scoreGoal < 750) {
      return { text: "Sangat Kompetitif Nasional", color: "text-sky" }
    } else {
      return { text: "Istimewa (Top 2% Nasional) 🏆", color: "text-coral" }
    }
  }, [scoreGoal])

  // Quiz active question
  const currentQuiz = quizQuestions[quizIndex]

  // Check quiz option selection
  const handleQuizSelect = (idx) => {
    if (quizChecked) return
    setQuizSelected(idx)
  }

  // Validate answer inside quiz
  const checkQuizAnswer = () => {
    if (quizSelected === null || quizChecked) return
    setQuizChecked(true)
    if (quizSelected === currentQuiz.correctIndex) {
      setQuizScore(prev => prev + 1)
      triggerToast("Jawaban Benar! +10 XP")
    } else {
      triggerToast("Jawaban Kurang Tepat. Pelajari pembahasannya!")
    }
  }

  // Advance to next quiz step
  const nextQuizStep = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1)
      setQuizSelected(null)
      setQuizChecked(false)
    } else {
      setQuizCompleted(true)
    }
  }

  // Restart practice test
  const resetQuiz = () => {
    setQuizIndex(0)
    setQuizSelected(null)
    setQuizChecked(false)
    setQuizCompleted(false)
    setQuizScore(0)
  }

  return (
    <div className="min-h-screen flex flex-col antialiased text-slate-700 bg-cream">
      
      {/* ================= HEADER & NAVIGATION (Navy + Sky accents) ================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            
            {/* Brand Logo & Cap */}
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => {
                setActiveTab('UTBK')
                resetFilters()
              }}
            >
              <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center text-white shadow-md shadow-navy/20 transition-transform duration-300 hover:scale-105">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-2xl text-navy tracking-tight">
                  Aksara<span className="text-sky font-semibold">Edu</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-semibold tracking-wider uppercase -mt-1">
                  Pintar UTBK & TKA
                </span>
              </div>
            </div>

            {/* Split primary navigation selector */}
            <nav className="flex space-x-1 bg-slate-100 p-1.5 rounded-2xl relative shadow-inner">
              <button
                onClick={() => setActiveTab('UTBK')}
                className={`px-8 py-2.5 rounded-xl font-heading font-bold text-sm tracking-wide transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === 'UTBK' 
                    ? "bg-sky text-white shadow-md shadow-sky/20 font-extrabold" 
                    : "bg-transparent hover:bg-slate-200 text-navy"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>UTBK</span>
              </button>
              
              <button
                onClick={() => setActiveTab('TKA')}
                className={`px-8 py-2.5 rounded-xl font-heading font-bold text-sm tracking-wide transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === 'TKA' 
                    ? "bg-sky text-white shadow-md shadow-sky/20 font-extrabold" 
                    : "bg-transparent hover:bg-slate-200 text-navy"
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>TKA</span>
              </button>
            </nav>

            {/* Student mini profiles */}
            <div className="flex items-center space-x-4">
              <div className="relative cursor-pointer p-2.5 hover:bg-slate-50 rounded-xl transition-colors group">
                <Bell className="w-5 h-5 text-navy group-hover:text-sky transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-coral rounded-full ring-2 ring-white"></span>
              </div>

              <div className="hidden md:flex flex-col text-right">
                <span className="font-heading font-bold text-sm text-navy">Bagas Pramudya</span>
                <span className="text-xs text-sage font-medium flex items-center justify-end space-x-1">
                  <span className="w-1.5 h-1.5 bg-sage rounded-full animate-pulse mr-1"></span>
                  Lvl 12 Pejuang PTN
                </span>
              </div>

              <div className="relative cursor-pointer group">
                <div className="w-11 h-11 rounded-xl bg-sky/10 border-2 border-sky/30 overflow-hidden shadow-xs hover:border-sky transition-colors">
                  <img 
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150" 
                    alt="Avatar" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                {/* Custom User Actions menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl p-2 hidden group-hover:block transition-all">
                  <a href="#profile" className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded-xl text-xs text-navy font-semibold">
                    <User className="w-4 h-4" />
                    <span>Profil Belajar</span>
                  </a>
                  <a href="#achievements" className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded-xl text-xs text-navy font-semibold">
                    <Award className="w-4 h-4" />
                    <span>Pencapaian (12)</span>
                  </a>
                  <div className="border-t border-slate-100 my-1"></div>
                  <a href="#logout" className="flex items-center space-x-2 p-2 hover:bg-red-50 text-red-600 rounded-xl text-xs font-semibold">
                    <LogOut className="w-4 h-4" />
                    <span>Keluar</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* ================= TKA NESTED SLIDE OUT SUB-MENU BAR ================= */}
      <div 
        className={`bg-white border-b border-slate-100 py-3.5 shadow-2xs transition-all duration-300 overflow-hidden ${
          activeTab === 'TKA' ? "max-h-20 opacity-100" : "max-h-0 opacity-0 pointer-events-none border-b-0 py-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Sub-tabs: SMP vs SMA (Using rounded-2xl capsule tabs) */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-heading font-extrabold text-navy/60 uppercase tracking-wider mr-2">
              Kategori TKA:
            </span>
            <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
              <button
                onClick={() => setTkaSubTab('SMP')}
                className={`px-5 py-1.5 rounded-lg font-heading font-bold text-xs transition-all duration-200 ${
                  tkaSubTab === 'SMP' 
                    ? "bg-navy text-white shadow-xs font-extrabold" 
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                SMP / MTs
              </button>
              
              <button
                onClick={() => setTkaSubTab('SMA')}
                className={`px-5 py-1.5 rounded-lg font-heading font-bold text-xs transition-all duration-200 ${
                  tkaSubTab === 'SMA' 
                    ? "bg-navy text-white shadow-xs font-extrabold" 
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                SMA / MA
              </button>
            </div>
          </div>

          {/* SMA Nested Subject Filters (Saintek vs Soshum) - ONLY visible under SMA category */}
          <div 
            className={`flex items-center space-x-2 transition-all duration-300 ${
              tkaSubTab === 'SMA' && activeTab === 'TKA' ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none hidden"
            }`}
          >
            <span className="text-xs font-heading font-extrabold text-navy/60 uppercase tracking-wider mr-2">
              Pilihan Minat:
            </span>
            <div className="flex space-x-1.5">
              <button
                onClick={() => setTkaSmaFilter('Semua')}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                  tkaSmaFilter === 'Semua' 
                    ? "border-navy bg-navy text-white shadow-xs font-extrabold" 
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                Semua
              </button>
              
              <button
                onClick={() => setTkaSmaFilter('Saintek')}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 flex items-center space-x-1 ${
                  tkaSmaFilter === 'Saintek' 
                    ? "border-sky bg-sky/10 text-sky font-extrabold" 
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-sky rounded-full"></span>
                <span>Saintek</span>
              </button>
              
              <button
                onClick={() => setTkaSmaFilter('Soshum')}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 flex items-center space-x-1 ${
                  tkaSmaFilter === 'Soshum' 
                    ? "border-coral bg-coral/10 text-coral font-extrabold" 
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-coral rounded-full"></span>
                <span>Soshum</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ================= MAIN CONTENT LAYOUT GRID ================= */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT SECTION: GRID & FILTER SHELF (8 COLS) ================= */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Dynamic Welcome Hero Card */}
            <div className="relative bg-gradient-to-br from-navy to-navy-dark text-white rounded-3xl p-6 sm:p-8 overflow-hidden shadow-xl shadow-navy/10">
              <div className="absolute -right-16 -top-16 w-64 h-64 bg-sky/15 rounded-full blur-3xl"></div>
              <div className="absolute right-12 bottom-0 w-44 h-44 bg-sage/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="bg-sky/20 text-sky-200 border border-sky-400/20 text-xs px-3 py-1 rounded-full font-semibold tracking-wide uppercase inline-flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 bg-sky rounded-full animate-ping"></span>
                    Countdown H-12 UTBK-SNBT 2026
                  </span>
                  <h1 className="font-heading font-extrabold text-2xl sm:text-3xl leading-tight">
                    Mau Tembus Kampus Impian?<br />Belajar Lebih Cerdas! 🚀
                  </h1>
                  <p class="text-slate-300 text-sm max-w-md font-light leading-relaxed">
                    Persiapkan dirimu dengan kumpulan materi kurikulum terbaru, simulasi kuis kognitif harian, dan monitoring estimasi kelulusan.
                  </p>
                </div>
                
                {/* Stats widget cards */}
                <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col justify-center items-center text-center">
                    <div className="w-8 h-8 rounded-full bg-coral/20 flex items-center justify-center mb-1">
                      <Flame className="w-4 h-4 text-coral" />
                    </div>
                    <span className="font-heading font-extrabold text-lg text-white">7 Hari</span>
                    <span class="text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Streak</span>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col justify-center items-center text-center">
                    <div className="w-8 h-8 rounded-full bg-sage/20 flex items-center justify-center mb-1">
                      <CheckCircle2 className="w-4 h-4 text-sage" />
                    </div>
                    <span className="font-heading font-extrabold text-lg text-white">78%</span>
                    <span class="text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Mastery</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Shelf: Search + Saved Toggle */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-navy">
                    {activeTab === 'UTBK' ? "Materi Belajar UTBK-SNBT" : `Materi TKA - ${tkaSubTab}`}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Pilih pelajaran terstruktur, tandai topik favorit, dan kerjakan latihan soalnya.
                  </p>
                </div>
                
                {/* Real-time search */}
                <div className="relative w-full sm:w-64">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari materi belajar..." 
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-2xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky/30 focus:border-sky transition-all placeholder:text-slate-400 bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Bookmark state filters */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-50">
                <button 
                  onClick={() => setShowOnlyBookmarked(!showOnlyBookmarked)}
                  className={`inline-flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                    showOnlyBookmarked 
                      ? "bg-sky text-white border border-sky hover:bg-sky-600 shadow-sm shadow-sky/20" 
                      : "bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600"
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${showOnlyBookmarked ? "text-white fill-white" : "text-slate-400"}`} />
                  <span>Tampilkan Tersimpan saja</span>
                  {bookmarkedIds.size > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${showOnlyBookmarked ? "bg-white text-sky" : "bg-sky text-white"}`}>
                      {bookmarkedIds.size}
                    </span>
                  )}
                </button>

                <span className="text-xs font-medium text-slate-400">
                  Menampilkan {visibleMaterials.length} materi belajar
                </span>
              </div>
            </div>

            {/* SUBJECT GRID CARDS */}
            {visibleMaterials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visibleMaterials.map(item => {
                  const isSaved = bookmarkedIds.has(item.id)
                  
                  let badgeColors = "bg-sage/10 text-sage"
                  if (item.difficulty === 'Sedang') badgeColors = "bg-sky/10 text-sky"
                  if (item.difficulty === 'Sulit') badgeColors = "bg-coral/10 text-coral"

                  return (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedMaterial(item)}
                      className="bg-white rounded-3xl p-6 border border-slate-100 hover:border-sky/20 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between group relative hover:-translate-y-1"
                    >
                      <div>
                        {/* Header card badges */}
                        <div className="flex items-center justify-between mb-4">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${badgeColors}`}>
                            {item.difficulty}
                          </span>
                          
                          <button 
                            onClick={(e) => toggleBookmark(item.id, e)}
                            className="p-2 bg-slate-50 hover:bg-sky/10 rounded-xl transition-all duration-200"
                            title="Tandai Materi"
                          >
                            <Bookmark className={`w-4 h-4 transition-all ${isSaved ? "fill-sky text-sky" : "text-slate-400 group-hover:text-sky"}`} />
                          </button>
                        </div>

                        {/* Detail text */}
                        <h3 className="font-heading font-extrabold text-base text-navy group-hover:text-sky transition-colors mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-light leading-relaxed mb-6 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Course progress footer elements */}
                      <div className="space-y-3.5 pt-4 border-t border-slate-50">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                            {item.lessonsCount} Topik Pembahasan
                          </span>
                          <span className="font-bold text-navy">{item.progress}% Selesai</span>
                        </div>
                        
                        {/* Style visual bar */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${item.progress >= 80 ? 'bg-sage' : 'bg-sky'}`} 
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>

                        <div className="flex justify-between items-center pt-1.5">
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <i className="w-3.5 h-3.5" />
                            Est: {item.timeStudy}
                          </span>
                          <span className="text-xs font-heading font-bold text-sky group-hover:underline inline-flex items-center gap-1">
                            Detail Silabus
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              /* Search Empty State view */
              <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FolderOpen className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-heading font-bold text-lg text-navy">Materi Tidak Ditemukan</h3>
                <p className="text-slate-400 text-xs mt-1 max-w-sm mx-auto">
                  Coba gunakan kata kunci pencarian alternatif atau nonaktifkan filter bookmark tersimpan Anda.
                </p>
                <button 
                  onClick={resetFilters} 
                  className="mt-4 px-5 py-2 bg-sky text-white font-heading font-semibold text-xs rounded-xl shadow-md shadow-sky/20 hover:scale-105 transition-transform"
                >
                  Reset Semua Filter
                </button>
              </div>
            )}

          </div>

          {/* ================= RIGHT COLUMN: INTERACTIVE UTILITIES (4 COLS) ================= */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* 1. Target Admission Simulator widget */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-2xs space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky/10 flex items-center justify-center text-sky">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-navy leading-tight">Simulator Target PTN</h3>
                  <p className="text-[10px] text-slate-400">Sesuaikan target skor UTBK kamu</p>
                </div>
              </div>

              {/* Dynamic displays */}
              <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100 relative overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-sky to-sage"></div>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Target Skor UTBK</span>
                <span className="font-heading font-extrabold text-4xl text-navy my-1 block">{scoreGoal}</span>
                <span className={`text-xs font-bold ${scoreBadgeDetails.color}`}>
                  {scoreBadgeDetails.text}
                </span>
              </div>

              {/* Slider Controller */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>400 (Rata-rata)</span>
                  <span>1000 (Sempurna)</span>
                </div>
                <input 
                  type="range"
                  min="400"
                  max="950"
                  value={scoreGoal}
                  onChange={(e) => setScoreGoal(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky"
                />
              </div>

              {/* Estimated list */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-bold text-navy uppercase tracking-wider flex items-center justify-between">
                  <span>Peluang Masuk Kampus</span>
                  <Info className="w-3.5 h-3.5 text-slate-300" title="Kalkulasi peluang kelulusan dari nilai UTBK nasional" />
                </h4>
                
                <div className="space-y-3">
                  {universityEstimates.map(uni => (
                    <div key={uni.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-navy flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${uni.barColor}`}></span>
                          {uni.name}
                        </span>
                        <span className="font-bold text-navy flex items-center space-x-1.5">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-sm font-bold uppercase border-0 ${uni.colorClass}`}>
                            {uni.status}
                          </span>
                          <span>{uni.chance}%</span>
                        </span>
                      </div>
                      
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-300 ${uni.barColor}`} 
                          style={{ width: `${uni.chance}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Interactive Daily Practice Quiz */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-2xs space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center text-coral">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-navy leading-tight">Kuis Kilat Harian</h3>
                    <p className="text-[10px] text-slate-400">Logika kognitif & literasi</p>
                  </div>
                </div>
                
                {!quizCompleted && (
                  <span className="text-xs font-bold text-sky bg-sky/10 px-2.5 py-1 rounded-xl">
                    {quizIndex + 1} / {quizQuestions.length}
                  </span>
                )}
              </div>

              {/* Dynamic quiz stages */}
              <div className="space-y-4">
                {!quizCompleted ? (
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-navy leading-relaxed bg-slate-50/50 p-4 border border-slate-100 rounded-2xl">
                      {currentQuiz.question}
                    </p>

                    <div className="space-y-2.5">
                      {currentQuiz.options.map((opt, oIdx) => {
                        let btnClass = "border-slate-200 hover:border-sky/50 bg-slate-50/50"
                        let checkIcon = null

                        if (quizSelected === oIdx) {
                          if (quizChecked) {
                            if (oIdx === currentQuiz.correctIndex) {
                              btnClass = "border-sage bg-sage/5 text-slate-800 font-semibold ring-1 ring-sage"
                              checkIcon = <CheckCircle2 className="w-4 h-4 text-sage ml-auto" />
                            } else {
                              btnClass = "border-coral bg-coral/5 text-slate-800 font-semibold ring-1 ring-coral"
                              checkIcon = <X className="w-4 h-4 text-coral ml-auto" />
                            }
                          } else {
                            btnClass = "border-sky bg-sky/5 text-slate-800 font-semibold ring-1 ring-sky/30 shadow-xs"
                            checkIcon = <div className="w-3.5 h-3.5 rounded-full border-4 border-sky ml-auto"></div>
                          }
                        } else {
                          if (quizChecked) {
                            if (oIdx === currentQuiz.correctIndex) {
                              btnClass = "border-sage bg-sage/5 text-slate-800 font-semibold ring-1 ring-sage"
                              checkIcon = <CheckCircle2 className="w-4 h-4 text-sage ml-auto" />
                            } else {
                              btnClass = "border-slate-100 opacity-60 bg-white"
                            }
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleQuizSelect(oIdx)}
                            disabled={quizChecked}
                            className={`w-full flex items-center p-3 text-left text-xs border rounded-2xl transition-all duration-200 ${btnClass}`}
                          >
                            <span className="w-6 h-6 rounded-lg bg-navy/5 text-navy font-bold flex items-center justify-center mr-3 text-[11px]">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {checkIcon}
                          </button>
                        )
                      })}
                    </div>

                    {/* Show explanation feedback after checking */}
                    {quizChecked && (
                      <div className={`p-4 border rounded-2xl space-y-1.5 ${
                        quizSelected === currentQuiz.correctIndex 
                          ? "bg-sage/10 border-sage/20 text-sage" 
                          : "bg-coral/10 border-coral/20 text-coral"
                      }`}>
                        <h4 className="text-xs font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          {quizSelected === currentQuiz.correctIndex ? "Jawaban Benar! +10 XP" : "Jawaban Kurang Tepat"}
                        </h4>
                        <p className="text-[11px] leading-relaxed font-light text-slate-600">
                          {currentQuiz.explanation}
                        </p>
                      </div>
                    )}

                    {/* Action buttons */}
                    <button
                      onClick={quizChecked ? nextQuizStep : checkQuizAnswer}
                      disabled={quizSelected === null}
                      className={`w-full py-3 rounded-2xl font-heading font-bold text-xs text-white transition-all shadow-md flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none hover:scale-[1.01] ${
                        quizChecked ? "bg-navy hover:bg-navy-dark shadow-navy/20" : "bg-sky hover:bg-sky-600 shadow-sky/20"
                      }`}
                    >
                      <span>{quizChecked ? (quizIndex < quizQuestions.length - 1 ? "Pertanyaan Selanjutnya" : "Lihat Hasil Kuis") : "Periksa Jawaban"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  /* Completed scoreboard view */
                  <div className="text-center p-6 space-y-5">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-md ${
                      quizScore >= 2 ? "text-sage bg-sage/10" : "text-coral bg-coral/10"
                    }`}>
                      <Award className="w-8 h-8" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-heading font-extrabold text-navy text-lg">Kuis Selesai!</h4>
                      <p className="text-xs text-slate-400">
                        {quizScore >= 2 ? "Hebat! Kamu siap menghadapi UTBK." : "Tetap semangat! Perbanyak latihan soal."}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 border border-slate-100 rounded-3xl grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Skor Kuis</span>
                        <span className="font-heading font-extrabold text-2xl text-navy">{quizScore} / {quizQuestions.length}</span>
                      </div>
                      <div className="text-center">
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Akurasi</span>
                        <span className="font-heading font-extrabold text-2xl text-navy">{Math.round((quizScore / quizQuestions.length) * 100)}%</span>
                      </div>
                    </div>

                    <button
                      onClick={resetQuiz}
                      className="w-full py-3 bg-sky hover:bg-sky-600 shadow-md shadow-sky/20 text-white font-heading font-bold text-xs rounded-2xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Ulangi Latihan Kuis</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 3. Community Leaderboard */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-2xs space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-navy text-sm">Leaderboard Pejuang</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Region Jawa Barat</span>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-2xl transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
                        alt="Rank 1" 
                        className="w-9 h-9 rounded-xl overflow-hidden object-cover border border-slate-100" 
                      />
                      <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-coral text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">1</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-navy">Clarissa Setiawan</span>
                      <span className="block text-[9px] text-slate-400">Target: Kedokteran UI</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-sage bg-sage/10 px-2.5 py-1 rounded-xl">9.420 XP</span>
                </div>

                <div className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-2xl transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" 
                        alt="Rank 2" 
                        className="w-9 h-9 rounded-xl overflow-hidden object-cover border border-slate-100" 
                      />
                      <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-slate-400 text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">2</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-navy">Fathur Rahman</span>
                      <span className="block text-[9px] text-slate-400">Target: STEI ITB</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-sky bg-sky/10 px-2.5 py-1 rounded-xl">8.950 XP</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-sky/5 border border-sky/10 rounded-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150" 
                        alt="Me" 
                        className="w-9 h-9 rounded-xl overflow-hidden object-cover border border-sky-200" 
                      />
                      <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-sky text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">8</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-navy">Bagas Pramudya (Kamu)</span>
                      <span className="block text-[9px] text-slate-500">Target: Aktuaria UGM</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-sky bg-sky px-2.5 py-1 rounded-xl text-white">7.820 XP</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* ================= DETAILED SYLLABUS MODAL OVERLAY ================= */}
      {selectedMaterial && (
        <div 
          onClick={() => setSelectedMaterial(null)}
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden transform transition-all relative"
          >
            {/* Modal Header row */}
            <div className="h-28 bg-gradient-to-r from-navy to-sky p-6 flex flex-col justify-end text-white relative">
              <button 
                onClick={() => setSelectedMaterial(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-2.5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              
              <span className="bg-coral text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full w-max mb-1.5">
                {selectedMaterial.category === 'UTBK' ? 'Materi UTBK-SNBT' : `Materi TKA - ${selectedMaterial.subCategory}`}
              </span>
              <h2 className="font-heading font-extrabold text-xl leading-tight">
                {selectedMaterial.title}
              </h2>
            </div>

            {/* Modal Scroll area */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-navy uppercase tracking-wider">Deskripsi Pembelajaran</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  {selectedMaterial.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Jumlah Materi</span>
                  <span className="font-heading font-extrabold text-lg text-navy">
                    {selectedMaterial.lessonsCount} Pelajaran
                  </span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Kesulitan</span>
                  <span className={`font-heading font-extrabold text-lg ${
                    selectedMaterial.difficulty === 'Sedang' 
                      ? 'text-sky' 
                      : selectedMaterial.difficulty === 'Sulit' 
                        ? 'text-coral' 
                        : 'text-sage'
                  }`}>
                    {selectedMaterial.difficulty}
                  </span>
                </div>
              </div>

              {/* Syllabus listings */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-navy uppercase tracking-wider">Kurikulum & Silabus (Selesai)</h4>
                <div className="space-y-2.5">
                  {selectedMaterial.syllabus.map((syl, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                      <span className="font-heading font-extrabold text-[10px] text-slate-400 bg-white border border-slate-100 w-6 h-6 rounded-md flex items-center justify-center">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={`text-xs flex-1 ${syl.completed ? 'text-navy font-semibold' : 'text-slate-400 font-light'}`}>
                        {syl.title}
                      </span>
                      {syl.completed ? (
                        <CheckSquare className="w-4.5 h-4.5 text-sage" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-slate-200" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => setSelectedMaterial(null)}
                  className="px-5 py-2.5 text-xs text-slate-500 font-heading font-semibold hover:bg-slate-50 rounded-xl transition-all"
                >
                  Kembali
                </button>
                <button 
                  onClick={() => {
                    setSelectedMaterial(null)
                    triggerToast(`Memulai modul pembelajaran: ${selectedMaterial.title}. Selamat belajar!`)
                  }}
                  className="px-6 py-2.5 bg-sky hover:bg-sky-600 text-white font-heading font-semibold text-xs rounded-xl shadow-md shadow-sky/20 hover:scale-[1.02] transition-all flex items-center space-x-1.5"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Mulai Pembelajaran</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ================= TOAST NOTIFICATION BANNER ================= */}
      <div 
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy text-white text-xs font-semibold px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2.5 transition-all duration-300 ${
          toastVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <CheckCircle2 className="w-4.5 h-4.5 text-sage" />
        <span>{toastMessage}</span>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t border-slate-100 mt-12 py-8 text-center text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs font-medium">&copy; 2026 AksaraEdu. Didesain dengan penuh dedikasi untuk kesuksesan akademik siswa Indonesia.</p>
        </div>
      </footer>

    </div>
  )
}
