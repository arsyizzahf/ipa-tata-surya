/* ==========================================================================
   JELAJAH TATA SURYA — GAME INTERAKTIF IPA
   Semua logika permainan, simulasi canvas, kuis, audio sintesis, dan progres.
   ========================================================================== */

(() => {
  "use strict";

  // ==================== 1. DATA ILMIAH TATA SURYA ====================
  const PLANETS = [
    {
      id: "mercury",
      order: 1,
      name: "Merkurius",
      group: "inner",
      type: "Planet Dalam (Terestrial)",
      color: "#9ca3af",
      gradient: "radial-gradient(circle at 32% 32%, #e5e7eb, #6b7280)",
      radiusPx: 6,
      orbitRadius: 48,
      speed: 2.2,
      distance: "0,39 SA (±57,9 juta km)",
      diameter: "4.879 km",
      rotation: "58,6 hari Bumi",
      revolution: "88 hari Bumi",
      moons: "0 satelit",
      temp: "-180 °C s.d. 430 °C",
      fact: "Planet terkecil dan terdekat dengan Matahari. Karena atmosfernya sangat tipis, perbedaan suhu siang dan malamnya sangat ekstrem!"
    },
    {
      id: "venus",
      order: 2,
      name: "Venus",
      group: "inner",
      type: "Planet Dalam (Terestrial)",
      color: "#fbbf24",
      gradient: "radial-gradient(circle at 32% 32%, #fef08a, #d97706)",
      radiusPx: 9,
      orbitRadius: 70,
      speed: 1.6,
      distance: "0,72 SA (±108,2 juta km)",
      diameter: "12.104 km",
      rotation: "243 hari (Retrograde)",
      revolution: "225 hari Bumi",
      moons: "0 satelit",
      temp: "±465 °C",
      fact: "Planet terpanas di Tata Surya akibat efek rumah kaca tebal dari gas CO₂. Venus berotasi berlawanan arah (dari timur ke barat) dan dijuluki Bintang Kejora."
    },
    {
      id: "earth",
      order: 3,
      name: "Bumi",
      group: "inner",
      type: "Planet Dalam (Terestrial)",
      color: "#38bdf8",
      gradient: "radial-gradient(circle at 32% 32%, #7dd3fc, #0284c7 65%, #15803d)",
      radiusPx: 10,
      orbitRadius: 96,
      speed: 1.25,
      distance: "1,00 SA (±149,6 juta km)",
      diameter: "12.742 km",
      rotation: "23 jam 56 menit",
      revolution: "365,25 hari",
      moons: "1 satelit (Bulan)",
      temp: "Rata-rata 15 °C",
      fact: "Satu-satunya planet yang diketahui memiliki air cair melimpah dan atmosfer kaya oksigen yang menopang kehidupan. Dijuluki Planet Biru."
    },
    {
      id: "mars",
      order: 4,
      name: "Mars",
      group: "inner",
      type: "Planet Dalam (Terestrial)",
      color: "#ef4444",
      gradient: "radial-gradient(circle at 32% 32%, #fca5a5, #b91c1c)",
      radiusPx: 8,
      orbitRadius: 124,
      speed: 0.95,
      distance: "1,52 SA (±227,9 juta km)",
      diameter: "6.779 km",
      rotation: "24 jam 37 menit",
      revolution: "687 hari Bumi",
      moons: "2 satelit (Phobos & Deimos)",
      temp: "Rata-rata -63 °C",
      fact: "Dijuluki Planet Merah karena permukaannya kaya oksida besi (karat). Memiliki gunung berapi tertinggi di Tata Surya bernama Olympus Mons."
    },
    {
      id: "jupiter",
      order: 5,
      name: "Jupiter",
      group: "outer",
      type: "Planet Luar (Raksasa Gas)",
      color: "#fdba74",
      gradient: "radial-gradient(circle at 32% 32%, #ffedd5, #ea580c 70%, #9a3412)",
      radiusPx: 18,
      orbitRadius: 168,
      speed: 0.62,
      distance: "5,20 SA (±778,5 juta km)",
      diameter: "139.820 km",
      rotation: "9 jam 55 menit (tercepat)",
      revolution: "11,9 tahun Bumi",
      moons: "95+ satelit (Ganymede terbesar)",
      temp: "Rata-rata -110 °C",
      fact: "Planet terbesar di Tata Surya dengan rotasi paling cepat. Memiliki badai raksasa yang bertahan ratusan tahun bernama Bintik Merah Besar."
    },
    {
      id: "saturn",
      order: 6,
      name: "Saturnus",
      group: "outer",
      type: "Planet Luar (Raksasa Gas)",
      color: "#fde68a",
      gradient: "radial-gradient(circle at 32% 32%, #fef9c3, #ca8a04)",
      hasRing: true,
      radiusPx: 15,
      orbitRadius: 208,
      speed: 0.45,
      distance: "9,58 SA (±1,43 miliar km)",
      diameter: "116.460 km",
      rotation: "10 jam 33 menit",
      revolution: "29,5 tahun Bumi",
      moons: "145+ satelit (Titan terbesar)",
      temp: "Rata-rata -140 °C",
      fact: "Terkenal dengan sistem cincin es dan batuan yang sangat lebar dan mencolok. Massa jenisnya lebih kecil dari air."
    },
    {
      id: "uranus",
      order: 7,
      name: "Uranus",
      group: "outer",
      type: "Planet Luar (Raksasa Es)",
      color: "#67e8f9",
      gradient: "radial-gradient(circle at 32% 32%, #cffafe, #0891b2)",
      hasRing: true,
      radiusPx: 12,
      orbitRadius: 244,
      speed: 0.32,
      distance: "19,20 SA (±2,87 miliar km)",
      diameter: "50.724 km",
      rotation: "17 jam 14 menit",
      revolution: "84 tahun Bumi",
      moons: "28 satelit",
      temp: "Rata-rata -195 °C",
      fact: "Berwarna biru kehijauan akibat gas metana di atmosfernya. Sumbu rotasinya miring ekstrem sekitar 98° sehingga tampak berputar menggelinding."
    },
    {
      id: "neptune",
      order: 8,
      name: "Neptunus",
      group: "outer",
      type: "Planet Luar (Raksasa Es)",
      color: "#3b82f6",
      gradient: "radial-gradient(circle at 32% 32%, #93c5fd, #1d4ed8)",
      radiusPx: 12,
      orbitRadius: 278,
      speed: 0.24,
      distance: "30,05 SA (±4,50 miliar km)",
      diameter: "49.244 km",
      rotation: "16 jam 6 menit",
      revolution: "164,8 tahun Bumi",
      moons: "16 satelit (Triton terbesar)",
      temp: "Rata-rata -200 °C",
      fact: "Planet terjauh dari Matahari dengan angin supersonik tercepat di Tata Surya hingga lebih dari 2.000 km/jam."
    }
  ];

  const EXTRA_BODIES = {
    sun: {
      id: "sun",
      name: "Matahari",
      type: "Bintang Pusat Tata Surya",
      color: "#fbbf24",
      distance: "Pusat Tata Surya (0 SA)",
      diameter: "1.392.700 km",
      rotation: "25–35 hari (diferensial)",
      revolution: "Mengelilingi pusat Galaksi Bimasakti",
      moons: "8 planet mengorbitnya",
      temp: "Permukaan ±5.500 °C | Inti 15 juta °C",
      fact: "Menyimpan 99,86% massa total Tata Surya! Energinya dihasilkan dari reaksi fusi nuklir yang mengubah hidrogen menjadi helium."
    },
    belt: {
      id: "belt",
      name: "Sabuk Asteroid",
      type: "Kumpulan Benda Langit Berbatu",
      color: "#a8a29e",
      distance: "2,2 – 3,2 SA (antara Mars & Jupiter)",
      diameter: "Jutaan batuan (terbesar: Ceres ±940 km)",
      rotation: "Bervariasi tiap asteroid",
      revolution: "3 – 6 tahun Bumi",
      moons: "Beberapa asteroid punya bulan kecil",
      temp: "Sekitar -73 °C hingga -108 °C",
      fact: "Daerah batas alami yang memisahkan Planet Dalam (Merkurius–Mars) dan Planet Luar (Jupiter–Neptunus)."
    },
    comet: {
      id: "comet",
      name: "Komet (Bintang Berekor)",
      type: "Bola Es, Debu & Gas",
      color: "#7dd3fc",
      distance: "Orbit sangat lonjong (elips)",
      diameter: "Inti beberapa km; ekor jutaan km",
      rotation: "Bervariasi",
      revolution: "Contoh: Komet Halley tiap ±76 tahun",
      moons: "Tidak ada",
      temp: "Sangat dingin jauh dari Matahari",
      fact: "Saat mendekati Matahari, es pada komet menyublim membentuk koma dan ekor bercahaya yang SELALU mengarah menjauhi Matahari karena angin surya!"
    }
  };

  const ARCADE_MISSIONS = [
    { targetId: "mercury", prompt: "Tangkap planet TERKECIL dan TERDEKAT dengan Matahari!" },
    { targetId: "venus", prompt: "Tangkap planet TERPANAS yang sering dijuluki Bintang Kejora!" },
    { targetId: "earth", prompt: "Tangkap 'Planet Biru' tempat kita tinggal yang punya 1 satelit alami!" },
    { targetId: "mars", prompt: "Tangkap 'Planet Merah' yang memiliki gunung api Olympus Mons!" },
    { targetId: "jupiter", prompt: "Tangkap planet TERBESAR di Tata Surya yang punya Bintik Merah Besar!" },
    { targetId: "saturn", prompt: "Tangkap planet yang terkenal dengan CINCIN ES paling mencolok!" },
    { targetId: "uranus", prompt: "Tangkap raksasa es yang sumbu rotasinya MIRING 98°!" },
    { targetId: "neptune", prompt: "Tangkap planet TERJAUH dari Matahari dengan angin tercepat!" },
    { targetId: "venus", prompt: "Tangkap planet yang berotasi RETROGRADE (dari timur ke barat)!" },
    { targetId: "jupiter", prompt: "Tangkap planet dengan kala ROTASI PALING CEPAT (sekitar 10 jam)!" }
  ];

  const QUIZ_BANK = [
    {
      topic: "Pusat Tata Surya",
      question: "Sumber energi utama Matahari yang menghasilkan cahaya dan panas berasal dari proses...",
      options: [
        "Pembakaran gas oksigen di permukaan",
        "Reaksi fusi nuklir hidrogen menjadi helium di inti",
        "Gesekan antara atmosfer Matahari dan planet",
        "Pemantulan cahaya bintang-bintang lain"
      ],
      answer: 1,
      hint: "Matahari tersusun atas gas hidrogen yang sangat padat dan panas di intinya.",
      explanation: "Di inti Matahari (suhu ±15 juta °C), terjadi reaksi fusi nuklir yang menggabungkan inti hidrogen menjadi helium dan melepaskan energi sangat besar."
    },
    {
      topic: "Karakteristik Planet",
      question: "Mengapa suhu permukaan Venus lebih panas daripada Merkurius meskipun jaraknya lebih jauh dari Matahari?",
      options: [
        "Venus memiliki atmosfer sangat tebal kaya CO₂ yang menimbulkan efek rumah kaca ekstrem",
        "Inti Venus memancarkan energi fusi nuklir seperti bintang",
        "Venus tidak pernah mengalami malam hari sama sekali",
        "Orbit Venus jauh lebih lonjong dibanding Merkurius"
      ],
      answer: 0,
      hint: "Panas Matahari yang masuk terperangkap oleh selimut gas tebal di atmosfernya.",
      explanation: "Atmosfer Venus didominasi karbon dioksida (CO₂) yang sangat tebal sehingga memerangkap panas (efek rumah kaca), membuat suhunya mencapai ±465 °C."
    },
    {
      topic: "Urutan & Sabuk Asteroid",
      question: "Perhatikan skema lintasan Tata Surya di samping. Sabuk Asteroid terletak di antara orbit planet bernomor...",
      diagram: "solar_order",
      options: [
        "2 (Venus) dan 3 (Bumi)",
        "3 (Bumi) dan 4 (Mars)",
        "4 (Mars) dan 5 (Jupiter)",
        "5 (Jupiter) dan 6 (Saturnus)"
      ],
      answer: 2,
      hint: "Sabuk Asteroid memisahkan Planet Dalam (4 planet pertama) dan Planet Luar.",
      explanation: "Sabuk Asteroid berada di antara orbit Mars (planet ke-4) dan Jupiter (planet ke-5), memisahkan kelompok Planet Terestrial dan Planet Jovian."
    },
    {
      topic: "Klasifikasi Planet",
      question: "Kelompok planet berikut yang seluruhnya termasuk Planet Dalam (Terestrial) adalah...",
      options: [
        "Merkurius, Venus, Bumi, Mars",
        "Mars, Jupiter, Saturnus, Uranus",
        "Merkurius, Bumi, Saturnus, Neptunus",
        "Jupiter, Saturnus, Uranus, Neptunus"
      ],
      answer: 0,
      hint: "Planet Dalam berada di antara Matahari dan Sabuk Asteroid serta berpermukaan batuan padat.",
      explanation: "Planet Dalam terdiri atas Merkurius, Venus, Bumi, dan Mars. Keempatnya berukuran relatif kecil dan memiliki permukaan berbatu."
    },
    {
      topic: "Gerak Planet",
      question: "Planet di Tata Surya yang arah rotasinya berlawanan dengan sebagian besar planet lain (berputar dari timur ke barat) adalah...",
      options: ["Merkurius", "Venus", "Mars", "Neptunus"],
      answer: 1,
      hint: "Planet ini juga dijuluki Bintang Kejora atau Bintang Fajar.",
      explanation: "Venus mengalami rotasi retrograde (dari timur ke barat), sehingga di Venus Matahari tampak terbit dari arah barat."
    },
    {
      topic: "Rotasi Bumi",
      question: "Peristiwa berikut ini yang merupakan akibat langsung dari ROTASI Bumi adalah...",
      options: [
        "Pergantian empat musim di belahan bumi utara dan selatan",
        "Terjadinya siang dan malam serta perbedaan zona waktu",
        "Perubahan lamanya waktu siang dan malam sepanjang tahun",
        "Terlihatnya rasi bintang yang berbeda setiap bulan"
      ],
      answer: 1,
      hint: "Rotasi adalah perputaran Bumi pada porosnya selama ±24 jam.",
      explanation: "Rotasi Bumi menyebabkan pergantian siang dan malam, gerak semu harian Matahari, perbedaan waktu antar wilayah, serta pembelokan arah angin (efek Coriolis)."
    },
    {
      topic: "Revolusi Bumi",
      question: "Revolusi Bumi mengelilingi Matahari disertai kemiringan sumbu Bumi sebesar 23,5° mengakibatkan terjadinya...",
      options: [
        "Pasang surut air laut harian",
        "Pergantian musim di wilayah subtropis dan sedang",
        "Gerhana Matahari total setiap bulan",
        "Perbedaan waktu antara WIB, WITA, dan WIT"
      ],
      answer: 1,
      hint: "Peristiwa ini berlangsung dalam siklus 1 tahun (365,25 hari).",
      explanation: "Kombinasi revolusi Bumi dan kemiringan sumbu 23,5° menyebabkan intensitas sinar Matahari di belahan utara dan selatan berubah-ubah, memicu pergantian musim."
    },
    {
      topic: "Gerhana",
      question: "Perhatikan diagram di samping! Fenomena yang terjadi ketika posisi Bulan berada tepat di antara Matahari dan Bumi adalah...",
      diagram: "eclipse_solar",
      options: [
        "Gerhana Bulan Total",
        "Gerhana Matahari",
        "Fase Bulan Purnama",
        "Pasang Perbani"
      ],
      answer: 1,
      hint: "Bayangan Bulan jatuh mengenai sebagian permukaan Bumi.",
      explanation: "Saat Matahari–Bulan–Bumi berada dalam satu garis lurus, cahaya Matahari menuju Bumi terhalang oleh Bulan sehingga terjadi Gerhana Matahari."
    },
    {
      topic: "Gerhana",
      question: "Pada diagram di samping, ketika seluruh permukaan Bulan masuk ke dalam bayangan inti Bumi (umbra), akan terjadi...",
      diagram: "eclipse_lunar",
      options: [
        "Gerhana Matahari Cincin",
        "Gerhana Bulan Sebagian",
        "Gerhana Bulan Total",
        "Fase Bulan Sabit"
      ],
      answer: 2,
      hint: "Bumi menghalangi cahaya Matahari sehingga bayangan Bumi menutupi Bulan sepenuhnya.",
      explanation: "Gerhana Bulan Total terjadi saat Bumi berada di antara Matahari dan Bulan, dan seluruh Bulan berada di daerah umbra (bayangan inti) Bumi."
    },
    {
      topic: "Fase Bulan",
      question: "Fase ketika seluruh sisi Bulan yang menghadap Bumi menerima cahaya Matahari sehingga tampak bulat penuh adalah...",
      diagram: "moon_phases",
      options: ["Bulan Baru (New Moon)", "Bulan Sabit Awal", "Kuartir Awal", "Bulan Purnama (Full Moon)"],
      answer: 3,
      hint: "Pada fase ini posisi Bulan berseberangan dengan Matahari dilihat dari Bumi.",
      explanation: "Saat Bulan berada pada sudut 180° dari Matahari (posisi oposisi), seluruh permukaan Bulan yang menghadap Bumi tersinari penuh dan tampak sebagai Bulan Purnama."
    },
    {
      topic: "Benda Langit Kecil",
      question: "Ketika sebuah komet mendekati Matahari, ke manakah arah ekor komet yang bercahaya selalu mengarah?",
      options: [
        "Selalu mengarah tepat menuju Matahari",
        "Selalu mengarah menjauhi Matahari",
        "Selalu sejajar dengan kutub utara Bumi",
        "Berputar melingkar mengikuti rotasi komet"
      ],
      answer: 1,
      hint: "Ada tekanan radiasi dan angin surya yang bertiup keluar dari Matahari.",
      explanation: "Angin surya dan tekanan radiasi Matahari mendorong gas dan debu dari kepala komet sehingga ekor komet selalu mengarah menjauhi Matahari."
    },
    {
      topic: "Meteor & Meteorit",
      question: "Batuan luar angkasa yang terbakar habis di atmosfer Bumi sehingga tampak seperti 'bintang jatuh' disebut...",
      options: ["Asteroid", "Meteoroid", "Meteor", "Meteorit"],
      answer: 2,
      hint: "Bedakan antara saat masih di angkasa (meteoroid), terbakar di atmosfer, dan yang sampai ke tanah (meteorit).",
      explanation: "Meteoroid adalah batu angkasa sebelum masuk atmosfer; Meteor adalah kilatan cahaya saat terbakar di atmosfer; Meteorit adalah sisa batuan yang berhasil mencapai permukaan Bumi."
    },
    {
      topic: "Satelit Alami",
      question: "Satelit alami terbesar di seluruh Tata Surya (bahkan lebih besar dari planet Merkurius) yang mengorbit Jupiter adalah...",
      options: ["Bulan", "Titan", "Ganymede", "Phobos"],
      answer: 2,
      hint: "Satelit ini adalah salah satu dari empat bulan Galilean milik Jupiter.",
      explanation: "Ganymede adalah satelit terbesar di Tata Surya (diameter ±5.268 km) yang mengorbit planet Jupiter."
    },
    {
      topic: "Planet Luar",
      question: "Planet manakah yang memiliki sumbu rotasi sangat miring (sekitar 98°) sehingga tampak berputar miring seperti menggelinding di orbitnya?",
      options: ["Saturnus", "Uranus", "Neptunus", "Jupiter"],
      answer: 1,
      hint: "Planet ini berwarna biru-hijau pucat dan merupakan planet ke-7 dari Matahari.",
      explanation: "Uranus memiliki kemiringan sumbu rotasi sekitar 98°, menyebabkan kutubnya bergantian menghadap Matahari selama puluhan tahun."
    },
    {
      topic: "Satuan Astronomi",
      question: "Dalam astronomi, jarak rata-rata antara Bumi dan Matahari (±149,6 juta km) ditetapkan sebagai...",
      options: [
        "1 Tahun Cahaya",
        "1 Satuan Astronomi (SA / AU)",
        "1 Parsec",
        "1 Kilometer Kubik"
      ],
      answer: 1,
      hint: "Digunakan untuk mengukur jarak antarplanet di dalam Tata Surya.",
      explanation: "1 Satuan Astronomi (SA) atau Astronomical Unit (AU) didefinisikan sebagai jarak rata-rata dari Bumi ke Matahari (±149,6 juta km)."
    }
  ];

  const BADGES_DEF = [
    { id: "orbit_architect", icon: "🧩", title: "Arsitek Orbit", desc: "Menuntaskan Susun Tata Surya & Klasifikasi Planet" },
    { id: "rocket_pilot", icon: "🚀", title: "Pilot Roket Andal", desc: "Menyelesaikan 10 Misi Roket Penjelajah" },
    { id: "quiz_champion", icon: "⚡", title: "Juara Antariksa", desc: "Meraih nilai ≥ 80% di Kuis Cepat Antariksa" },
    { id: "eclipse_scientist", icon: "🌒", title: "Ilmuwan Gerhana", desc: "Mengamati Gerhana Matahari & Bulan di Lab" },
    { id: "fact_collector", icon: "🔭", title: "Kolektor Fakta", desc: "Menjelajahi minimal 6 benda langit di Lab Orbit" },
    { id: "master_explorer", icon: "🏆", title: "Penjelajah Master", desc: "Mengumpulkan total 800+ XP" }
  ];

  // ==================== 2. STATE & PENYIMPANAN LOKAL ====================
  const STORAGE_KEY = "jelajah_tata_surya_v1";

  const defaultProgress = {
    playerName: "Astronaut Muda",
    xp: 0,
    soundEnabled: true,
    orbitCompleted: false,
    bestArcade: 0,
    bestQuizPct: 0,
    badges: [],
    inspectedBodies: [],
    sawSolarEclipse: false,
    sawLunarEclipse: false
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultProgress };
      const parsed = JSON.parse(raw);
      return { ...defaultProgress, ...parsed };
    } catch {
      return { ...defaultProgress };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan jika storage dibatasi
    }
    updateHudAndHome();
  }

  function addXP(amount) {
    if (amount <= 0) return;
    progress.xp += amount;
    if (progress.xp >= 800) {
      unlockBadge("master_explorer");
    }
    saveProgress();
  }

  function unlockBadge(badgeId) {
    if (!progress.badges.includes(badgeId)) {
      progress.badges.push(badgeId);
      playTone("badge");
      saveProgress();
    }
  }

  function getRankTitle(xp) {
    if (xp >= 1500) return "Laksamana Galaksi 🌟";
    if (xp >= 800) return "Komandan Tata Surya 🚀";
    if (xp >= 400) return "Navigator Orbit 🛰️";
    if (xp >= 150) return "Astronaut Muda 👨‍🚀";
    return "Kadet Antariksa 🌠";
  }

  // ==================== 3. AUDIO SINTESIS (WEB AUDIO API) ====================
  let audioCtx = null;

  function playTone(type) {
    if (!progress.soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    const playNote = (freq, start, dur, wave = "sine", gainVal = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    if (type === "success") {
      playNote(523.25, now, 0.12, "triangle", 0.09);
      playNote(659.25, now + 0.09, 0.16, "triangle", 0.09);
    } else if (type === "error") {
      playNote(220, now, 0.14, "sawtooth", 0.06);
      playNote(175, now + 0.11, 0.2, "sawtooth", 0.06);
    } else if (type === "click") {
      playNote(440, now, 0.05, "sine", 0.04);
    } else if (type === "badge") {
      playNote(523.25, now, 0.11, "triangle", 0.09);
      playNote(659.25, now + 0.1, 0.11, "triangle", 0.09);
      playNote(783.99, now + 0.2, 0.14, "triangle", 0.09);
      playNote(1046.5, now + 0.32, 0.28, "triangle", 0.1);
    }
  }

  // ==================== 4. NAVIGASI & DOM UTILITAS ====================
  const $ = (id) => document.getElementById(id);

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(name) {
    // Hentikan timer/loop mode lain saat berpindah layar
    stopArcadeLoop();
    stopQuizTimer();
    if (name !== "lab") {
      labRunning = false;
    }

    document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
    const target = $(`screen-${name}`);
    if (target) target.classList.add("active");

    $("btn-back-home").classList.toggle("hidden", name === "home");

    if (name === "orbit") initOrbitGame();
    if (name === "arcade") prepareArcadeScreen();
    if (name === "quiz") startQuizGame();
    if (name === "lab") initLabScreen();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHudAndHome() {
    $("hud-player-name").textContent = progress.playerName;
    $("hud-xp").textContent = progress.xp;
    $("hud-badges-count").textContent = `${progress.badges.length}/${BADGES_DEF.length}`;
    $("btn-sound").textContent = progress.soundEnabled ? "🔊" : "🔇";

    $("input-player-name").value = progress.playerName === "Astronaut Muda" ? "" : progress.playerName;
    $("home-rank").textContent = getRankTitle(progress.xp);
    $("home-best-arcade").textContent = `${progress.bestArcade} Poin`;
    $("home-best-quiz").textContent = `${progress.bestQuizPct}%`;

    $("status-mode-orbit").textContent = progress.orbitCompleted ? "✅ Selesai!" : "Belum selesai";
    $("status-mode-arcade").textContent = `Skor terbaik: ${progress.bestArcade}`;
    $("status-mode-quiz").textContent = `Skor terbaik: ${progress.bestQuizPct}%`;
  }

  // ==================== 5. LATAR BINTANG BERKELIP ====================
  function initStarfield() {
    const canvas = $("starfield-canvas");
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(140, Math.floor((canvas.width * canvas.height) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.3 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(226, 238, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  // ==================== 6. MODE 1: SUSUN TATA SURYA ====================
  let orbitState = {
    lives: 3,
    placedCount: 0,
    selectedPlanetId: null,
    classifiedCount: 0
  };

  function createPlanetChipElement(planet, draggable = true) {
    const chip = document.createElement("div");
    chip.className = "planet-chip";
    chip.dataset.planetId = planet.id;
    chip.draggable = draggable;

    const orb = document.createElement("span");
    orb.className = `planet-orb ${planet.hasRing ? "has-ring" : ""}`;
    orb.style.background = planet.gradient;

    const label = document.createElement("span");
    label.textContent = planet.name;

    chip.appendChild(orb);
    chip.appendChild(label);

    chip.addEventListener("click", () => {
      playTone("click");
      document.querySelectorAll(".planet-chip.selected").forEach((el) => el.classList.remove("selected"));
      if (orbitState.selectedPlanetId === planet.id) {
        orbitState.selectedPlanetId = null;
      } else {
        orbitState.selectedPlanetId = planet.id;
        chip.classList.add("selected");
      }
    });

    if (draggable) {
      chip.addEventListener("dragstart", (e) => {
        orbitState.selectedPlanetId = planet.id;
        e.dataTransfer.setData("text/plain", planet.id);
      });
    }
    return chip;
  }

  function initOrbitGame() {
    orbitState = { lives: 3, placedCount: 0, selectedPlanetId: null, classifiedCount: 0 };
    $("orbit-stage-title").textContent = "Tahap 1: Susun Urutan 8 Planet dari Matahari";
    $("orbit-stage-desc").textContent = "Seret planet dari dek bawah (atau klik planet lalu klik orbit bernomor) ke posisi yang tepat!";
    $("orbit-stage-1").classList.remove("hidden");
    $("orbit-stage-2").classList.add("hidden");
    $("orbit-lives").textContent = "❤️❤️❤️";
    $("orbit-progress").textContent = "0/8";
    setOrbitFeedback("info", "Pilih planet di bawah, lalu letakkan pada Orbit #1 (terdekat dengan Matahari) hingga Orbit #8 (terjauh).");

    const slotsWrap = $("orbit-slots");
    slotsWrap.innerHTML = "";
    for (let i = 1; i <= 8; i++) {
      const slot = document.createElement("div");
      slot.className = `orbit-slot ${i === 4 ? "slot-belt" : ""}`;
      slot.dataset.order = String(i);
      slot.innerHTML = `<span class="slot-num">Orbit #${i}</span><span class="slot-hint">Taruh di sini</span>`;

      slot.addEventListener("dragover", (e) => {
        if (slot.classList.contains("filled")) return;
        e.preventDefault();
        slot.classList.add("drag-over");
      });
      slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("drag-over");
        const pid = e.dataTransfer.getData("text/plain") || orbitState.selectedPlanetId;
        if (pid) attemptPlacePlanet(pid, i, slot);
      });
      slot.addEventListener("click", () => {
        if (slot.classList.contains("filled")) return;
        if (orbitState.selectedPlanetId) {
          attemptPlacePlanet(orbitState.selectedPlanetId, i, slot);
        } else {
          setOrbitFeedback("info", "Klik salah satu planet pada Dek Planet di bawah terlebih dahulu!");
        }
      });
      slotsWrap.appendChild(slot);
    }

    const tray = $("orbit-tray");
    tray.innerHTML = "";
    shuffleArray(PLANETS).forEach((p) => tray.appendChild(createPlanetChipElement(p)));
  }

  function setOrbitFeedback(type, htmlMsg) {
    const box = $("orbit-feedback");
    box.className = `feedback-banner ${type}`;
    box.innerHTML = htmlMsg;
  }

  function attemptPlacePlanet(planetId, slotOrder, slotEl) {
    if (orbitState.lives <= 0) return;
    const planet = PLANETS.find((p) => p.id === planetId);
    if (!planet) return;

    if (planet.order === slotOrder) {
      playTone("success");
      slotEl.classList.add("filled");
      slotEl.innerHTML = `
        <span class="slot-num">Orbit #${slotOrder}</span>
        <span class="planet-orb ${planet.hasRing ? "has-ring" : ""}" style="background:${planet.gradient}; width:34px; height:34px; margin:4px 0;"></span>
        <strong>${planet.name}</strong>
      `;
      const chip = $("orbit-tray").querySelector(`[data-planet-id="${planetId}"]`);
      if (chip) chip.remove();
      orbitState.selectedPlanetId = null;
      orbitState.placedCount += 1;
      $("orbit-progress").textContent = `${orbitState.placedCount}/8`;
      addXP(15);
      setOrbitFeedback("success", `Tepat! <strong>${planet.name}</strong> berada di Orbit #${slotOrder}. ${planet.fact}`);

      if (orbitState.placedCount === 8) {
        setTimeout(startClassifyStage, 900);
      }
    } else {
      playTone("error");
      orbitState.lives -= 1;
      $("orbit-lives").textContent = orbitState.lives > 0 ? "❤️".repeat(orbitState.lives) : "💔 Habis";
      const hintDir = planet.order < slotOrder ? "lebih dekat ke Matahari" : "lebih jauh dari Matahari";
      if (orbitState.lives <= 0) {
        setOrbitFeedback("error", `Nyawa habis! Urutan yang benar: Merkurius–Venus–Bumi–Mars–Jupiter–Saturnus–Uranus–Neptunus. Klik <strong>Ulangi</strong> untuk mencoba lagi!`);
      } else {
        setOrbitFeedback("error", `Belum tepat! <strong>${planet.name}</strong> letaknya ${hintDir} daripada Orbit #${slotOrder}.`);
      }
    }
  }

  function startClassifyStage() {
    $("orbit-stage-title").textContent = "Tahap Bonus: Kelompokkan Planet Dalam & Planet Luar";
    $("orbit-stage-desc").textContent = "Pilih planet di bawah, lalu klik kotak Planet Dalam atau Planet Luar yang tepat!";
    $("orbit-stage-1").classList.add("hidden");
    $("orbit-stage-2").classList.remove("hidden");
    $("zone-inner-list").innerHTML = "";
    $("zone-outer-list").innerHTML = "";
    orbitState.selectedPlanetId = null;
    orbitState.classifiedCount = 0;

    const tray = $("classify-tray");
    tray.innerHTML = "";
    shuffleArray(PLANETS).forEach((p) => tray.appendChild(createPlanetChipElement(p)));

    const cfBox = $("classify-feedback");
    cfBox.className = "feedback-banner info";
    cfBox.innerHTML = "Kelompokkan seluruh 8 planet untuk mendapatkan lencana <strong>Arsitek Orbit</strong>!";
  }

  function setupClassifyZones() {
    document.querySelectorAll(".classify-zone").forEach((zone) => {
      const group = zone.dataset.group;
      zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("drag-over");
      });
      zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        const pid = e.dataTransfer.getData("text/plain") || orbitState.selectedPlanetId;
        if (pid) attemptClassifyPlanet(pid, group);
      });
      zone.addEventListener("click", () => {
        if (orbitState.selectedPlanetId) {
          attemptClassifyPlanet(orbitState.selectedPlanetId, group);
        }
      });
    });
  }

  function attemptClassifyPlanet(planetId, targetGroup) {
    const planet = PLANETS.find((p) => p.id === planetId);
    if (!planet) return;
    const cfBox = $("classify-feedback");

    if (planet.group === targetGroup) {
      playTone("success");
      const chip = $("classify-tray").querySelector(`[data-planet-id="${planetId}"]`);
      if (chip) chip.remove();
      orbitState.selectedPlanetId = null;
      orbitState.classifiedCount += 1;

      const badge = document.createElement("span");
      badge.className = "planet-chip";
      badge.style.cursor = "default";
      badge.innerHTML = `<span class="planet-orb ${planet.hasRing ? "has-ring" : ""}" style="background:${planet.gradient}"></span><span>${planet.name}</span>`;
      $(`zone-${targetGroup}-list`).appendChild(badge);
      addXP(15);

      if (orbitState.classifiedCount === 8) {
        progress.orbitCompleted = true;
        addXP(60);
        unlockBadge("orbit_architect");
        cfBox.className = "feedback-banner success";
        cfBox.innerHTML = "🎉 Luar biasa! Semua planet terpasang dan terkelompok dengan sempurna! Lencana <strong>Arsitek Orbit</strong> terbuka (+60 XP bonus).";
      } else {
        cfBox.className = "feedback-banner success";
        cfBox.innerHTML = `Benar! <strong>${planet.name}</strong> termasuk <strong>${planet.type}</strong>. (${orbitState.classifiedCount}/8)`;
      }
    } else {
      playTone("error");
      cfBox.className = "feedback-banner error";
      cfBox.innerHTML = `Kurang tepat! Ingat batas <strong>Sabuk Asteroid</strong>: Merkurius–Mars adalah Planet Dalam, sedangkan Jupiter–Neptunus adalah Planet Luar.`;
    }
  }

  // ==================== 7. MODE 2: MISI ROKET PENJELAJAH (ARCADE) ====================
  let arcade = {
    running: false,
    paused: false,
    rafId: null,
    missionIdx: 0,
    score: 0,
    combo: 1,
    lives: 3,
    rocketX: 420,
    rocketTargetX: null,
    moveLeft: false,
    moveRight: false,
    items: [],
    particles: [],
    spawnTimer: 0,
    lastTime: 0
  };

  function prepareArcadeScreen() {
    $("arcade-overlay").classList.remove("hidden");
    $("arcade-overlay-title").textContent = "Siap Meluncur ke Antariksa?";
    $("arcade-overlay-desc").innerHTML = "Gunakan tombol <strong>◀ ▶</strong> atau <strong>A / D</strong>, geser langsung di canvas, atau tombol kontrol di bawah untuk menangkap planet target.";
    $("btn-arcade-start").textContent = "🚀 Mulai Misi";
    $("arcade-prompt").textContent = "Tekan Mulai Misi untuk menerbangkan roket!";
    $("arcade-mission-num").textContent = `1/${ARCADE_MISSIONS.length}`;
    $("arcade-score").textContent = "0";
    $("arcade-lives").textContent = "🛡️🛡️🛡️";
    drawArcadeIdle();
  }

  function drawArcadeIdle() {
    const canvas = $("arcade-canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#040817";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawRocket(ctx, canvas.width / 2, canvas.height - 58);
  }

  function startArcadeGame() {
    arcade = {
      running: true,
      paused: false,
      rafId: null,
      missionIdx: 0,
      score: 0,
      combo: 1,
      lives: 3,
      rocketX: 420,
      rocketTargetX: null,
      moveLeft: false,
      moveRight: false,
      items: [],
      particles: [],
      spawnTimer: 0,
      lastTime: performance.now()
    };
    $("arcade-overlay").classList.add("hidden");
    $("btn-arcade-pause").textContent = "⏸ Jeda";
    updateArcadeHud();
    setArcadeFeedback("info", "Arahkan roket ke planet target! Hindari meteoroid batu.");
    arcade.rafId = requestAnimationFrame(arcadeTick);
  }

  function stopArcadeLoop() {
    arcade.running = false;
    if (arcade.rafId) {
      cancelAnimationFrame(arcade.rafId);
      arcade.rafId = null;
    }
  }

  function updateArcadeHud() {
    const m = ARCADE_MISSIONS[arcade.missionIdx] || ARCADE_MISSIONS[0];
    $("arcade-mission-num").textContent = `${Math.min(arcade.missionIdx + 1, ARCADE_MISSIONS.length)}/${ARCADE_MISSIONS.length}`;
    $("arcade-score").textContent = arcade.score;
    $("arcade-lives").textContent = arcade.lives > 0 ? "🛡️".repeat(arcade.lives) : "💥 Habis";
    $("arcade-prompt").textContent = m.prompt;
  }

  function setArcadeFeedback(type, msg) {
    const el = $("arcade-feedback");
    el.className = `feedback-banner ${type}`;
    el.innerHTML = msg;
  }

  function spawnArcadeWaveItem(canvasWidth) {
    const mission = ARCADE_MISSIONS[arcade.missionIdx];
    const roll = Math.random();

    // 45% planet target, 33% planet pengecoh, 22% meteoroid
    if (roll < 0.45) {
      const target = PLANETS.find((p) => p.id === mission.targetId);
      arcade.items.push({
        kind: "planet",
        planet: target,
        x: 55 + Math.random() * (canvasWidth - 110),
        y: -36,
        vy: 135 + arcade.missionIdx * 12 + Math.random() * 45,
        r: 25
      });
    } else if (roll < 0.78) {
      const distractors = PLANETS.filter((p) => p.id !== mission.targetId);
      const pick = distractors[Math.floor(Math.random() * distractors.length)];
      arcade.items.push({
        kind: "planet",
        planet: pick,
        x: 55 + Math.random() * (canvasWidth - 110),
        y: -36,
        vy: 130 + arcade.missionIdx * 10 + Math.random() * 45,
        r: 24
      });
    } else {
      arcade.items.push({
        kind: "meteor",
        x: 45 + Math.random() * (canvasWidth - 90),
        y: -30,
        vy: 165 + arcade.missionIdx * 14 + Math.random() * 55,
        r: 18,
        angle: Math.random() * Math.PI
      });
    }
  }

  function createBurst(x, y, color) {
    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.2;
      const spd = 60 + Math.random() * 140;
      arcade.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55,
        color
      });
    }
  }

  function arcadeTick(now) {
    if (!arcade.running) return;
    const dt = Math.min(0.05, (now - arcade.lastTime) / 1000);
    arcade.lastTime = now;

    if (!arcade.paused) {
      const canvas = $("arcade-canvas");
      const ctx = canvas.getContext("2d");

      // Gerak roket
      const speed = 430;
      if (arcade.moveLeft) arcade.rocketX -= speed * dt;
      if (arcade.moveRight) arcade.rocketX += speed * dt;
      if (arcade.rocketTargetX !== null) {
        const diff = arcade.rocketTargetX - arcade.rocketX;
        arcade.rocketX += diff * Math.min(1, dt * 14);
      }
      arcade.rocketX = Math.max(36, Math.min(canvas.width - 36, arcade.rocketX));

      // Spawn objek
      arcade.spawnTimer -= dt;
      if (arcade.spawnTimer <= 0) {
        spawnArcadeWaveItem(canvas.width);
        arcade.spawnTimer = Math.max(0.68, 1.25 - arcade.missionIdx * 0.05);
      }

      // Update & gambar latar
      ctx.fillStyle = "#040817";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Garis lintasan bintang ringan
      ctx.fillStyle = "rgba(186, 230, 253, 0.28)";
      for (let i = 0; i < 18; i++) {
        const sx = (i * 97 + 40) % canvas.width;
        const sy = ((now * 0.08 + i * 73) % canvas.height);
        ctx.fillRect(sx, sy, 2, 7);
      }

      const rocketY = canvas.height - 54;
      const mission = ARCADE_MISSIONS[arcade.missionIdx];

      // Update items
      for (let i = arcade.items.length - 1; i >= 0; i--) {
        const item = arcade.items[i];
        item.y += item.vy * dt;

        // Gambar item
        if (item.kind === "meteor") {
          item.angle += dt * 2.5;
          ctx.save();
          ctx.translate(item.x, item.y);
          ctx.rotate(item.angle);
          ctx.fillStyle = "#78716c";
          ctx.beginPath();
          ctx.moveTo(-16, -6);
          ctx.lineTo(-4, -18);
          ctx.lineTo(14, -10);
          ctx.lineTo(16, 8);
          ctx.lineTo(2, 16);
          ctx.lineTo(-14, 10);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#f97316";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        } else {
          drawCanvasPlanet(ctx, item.x, item.y, item.r, item.planet);
          ctx.fillStyle = "#f8fafc";
          ctx.font = "bold 12px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(item.planet.name, item.x, item.y + item.r + 15);
        }

        // Deteksi tabrakan roket
        const dx = item.x - arcade.rocketX;
        const dy = item.y - rocketY;
        const hitDist = item.r + 22;
        if (dx * dx + dy * dy < hitDist * hitDist) {
          arcade.items.splice(i, 1);
          if (item.kind === "meteor") {
            playTone("error");
            arcade.lives -= 1;
            arcade.combo = 1;
            createBurst(item.x, item.y, "#f87171");
            setArcadeFeedback("error", "Awas! Roket menabrak meteoroid (-1 perisai).");
          } else if (item.planet.id === mission.targetId) {
            playTone("success");
            const gained = 100 * arcade.combo;
            arcade.score += gained;
            arcade.combo = Math.min(4, arcade.combo + 1);
            addXP(25);
            createBurst(item.x, item.y, "#34d399");
            setArcadeFeedback("success", `Tepat! <strong>${item.planet.name}</strong> tertangkap (+${gained} poin, kombo x${arcade.combo - 1})!`);
            arcade.missionIdx += 1;
            arcade.items = []; // Bersihkan layar untuk misi baru
            if (arcade.missionIdx >= ARCADE_MISSIONS.length) {
              finishArcadeGame(true);
              return;
            }
          } else {
            playTone("error");
            arcade.lives -= 1;
            arcade.combo = 1;
            createBurst(item.x, item.y, "#fbbf24");
            setArcadeFeedback("error", `Salah target! Itu <strong>${item.planet.name}</strong>. Periksa kembali ciri planet yang diminta.`);
          }

          updateArcadeHud();
          if (arcade.lives <= 0) {
            finishArcadeGame(false);
            return;
          }
          continue;
        }

        if (item.y > canvas.height + 50) {
          arcade.items.splice(i, 1);
        }
      }

      // Gambar roket & partikel
      drawRocket(ctx, arcade.rocketX, rocketY);
      for (let i = arcade.particles.length - 1; i >= 0; i--) {
        const pt = arcade.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) {
          arcade.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = pt.life / 0.55;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    arcade.rafId = requestAnimationFrame(arcadeTick);
  }

  function drawCanvasPlanet(ctx, x, y, r, planet) {
    ctx.save();
    if (planet.hasRing) {
      ctx.strokeStyle = "rgba(253, 230, 138, 0.8)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.65, r * 0.45, -0.25, 0, Math.PI * 2);
      ctx.stroke();
    }
    const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.15, x, y, r);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.25, planet.color);
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRocket(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    // Api pendorong
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.moveTo(-8, 22);
    ctx.lineTo(0, 38 + Math.random() * 6);
    ctx.lineTo(8, 22);
    ctx.closePath();
    ctx.fill();

    // Sayap
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.lineTo(-24, 22);
    ctx.lineTo(-10, 20);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(14, 4);
    ctx.lineTo(24, 22);
    ctx.lineTo(10, 20);
    ctx.closePath();
    ctx.fill();

    // Badan roket
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(16, -6, 12, 22);
    ctx.lineTo(-12, 22);
    ctx.quadraticCurveTo(-16, -6, 0, -28);
    ctx.closePath();
    ctx.fill();

    // Jendela kokpit
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(0, -4, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function finishArcadeGame(won) {
    stopArcadeLoop();
    if (arcade.score > progress.bestArcade) {
      progress.bestArcade = arcade.score;
    }
    if (won) {
      unlockBadge("rocket_pilot");
      addXP(80);
      playTone("badge");
    }
    saveProgress();

    $("arcade-overlay").classList.remove("hidden");
    $("arcade-overlay-title").textContent = won ? "🎉 Semua Misi Roket Berhasil!" : "💥 Perisai Roket Habis!";
    $("arcade-overlay-desc").textContent = won
      ? `Hebat! Kamu menuntaskan 10 misi antariksa dengan skor ${arcade.score} poin (+80 XP bonus).`
      : `Kamu mencapai misi ke-${arcade.missionIdx + 1} dengan skor ${arcade.score} poin. Ayo coba lagi!`;
    $("btn-arcade-start").textContent = "↻ Terbang Lagi";
  }

  function setupArcadeControls() {
    window.addEventListener("keydown", (e) => {
      if (!arcade.running) return;
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") arcade.moveLeft = true;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") arcade.moveRight = true;
    });
    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") arcade.moveLeft = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") arcade.moveRight = false;
    });

    const canvas = $("arcade-canvas");
    const updatePointer = (clientX) => {
      if (!arcade.running || arcade.paused) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      arcade.rocketTargetX = (clientX - rect.left) * scaleX;
    };
    canvas.addEventListener("pointerdown", (e) => updatePointer(e.clientX));
    canvas.addEventListener("pointermove", (e) => {
      if (e.buttons > 0 || e.pointerType === "touch") updatePointer(e.clientX);
    });
    canvas.addEventListener("pointerup", () => { arcade.rocketTargetX = null; });

    const bindHoldBtn = (btnId, prop) => {
      const btn = $(btnId);
      btn.addEventListener("pointerdown", () => { arcade[prop] = true; arcade.rocketTargetX = null; });
      btn.addEventListener("pointerup", () => { arcade[prop] = false; });
      btn.addEventListener("pointerleave", () => { arcade[prop] = false; });
    };
    bindHoldBtn("btn-rocket-left", "moveLeft");
    bindHoldBtn("btn-rocket-right", "moveRight");

    $("btn-arcade-start").addEventListener("click", startArcadeGame);
    $("btn-arcade-pause").addEventListener("click", () => {
      if (!arcade.running) return;
      arcade.paused = !arcade.paused;
      $("btn-arcade-pause").textContent = arcade.paused ? "▶ Lanjut" : "⏸ Jeda";
    });
  }

  // ==================== 8. MODE 3: KUIS CEPAT ANTARIKSA ====================
  let quiz = {
    questions: [],
    index: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 1,
    timer: 20,
    intervalId: null,
    answered: false,
    left5050: 2,
    leftHint: 2
  };

  function getDiagramSvg(kind) {
    if (kind === "eclipse_solar") {
      return `
        <svg viewBox="0 0 340 160" role="img" aria-label="Diagram posisi Matahari, Bulan, dan Bumi">
          <rect width="340" height="160" rx="12" fill="#070d24" />
          <circle cx="48" cy="80" r="30" fill="#fbbf24" />
          <text x="48" y="128" fill="#fde68a" font-size="11" text-anchor="middle">Matahari</text>
          <polygon points="68,54 220,76 220,84 68,106" fill="rgba(251,191,36,0.16)" />
          <circle cx="170" cy="80" r="11" fill="#cbd5e1" />
          <text x="170" y="108" fill="#e2e8f0" font-size="11" text-anchor="middle">Bulan</text>
          <polygon points="175,69 272,78 272,82 175,91" fill="rgba(2,6,23,0.85)" />
          <circle cx="282" cy="80" r="22" fill="#38bdf8" />
          <text x="282" y="120" fill="#bae6fd" font-size="11" text-anchor="middle">Bumi</text>
        </svg>`;
    }
    if (kind === "eclipse_lunar") {
      return `
        <svg viewBox="0 0 340 160" role="img" aria-label="Diagram Gerhana Bulan Total">
          <rect width="340" height="160" rx="12" fill="#070d24" />
          <circle cx="44" cy="80" r="28" fill="#fbbf24" />
          <text x="44" y="125" fill="#fde68a" font-size="11" text-anchor="middle">Matahari</text>
          <circle cx="180" cy="80" r="22" fill="#38bdf8" />
          <text x="180" y="118" fill="#bae6fd" font-size="11" text-anchor="middle">Bumi</text>
          <polygon points="184,58 310,72 310,88 184,102" fill="rgba(15,23,42,0.9)" stroke="#64748b" stroke-dasharray="3 2" />
          <circle cx="272" cy="80" r="10" fill="#b91c1c" />
          <text x="272" y="108" fill="#fca5a5" font-size="11" text-anchor="middle">Bulan di Umbra</text>
        </svg>`;
    }
    if (kind === "moon_phases") {
      return `
        <svg viewBox="0 0 340 160" role="img" aria-label="Ilustrasi Fase Bulan Purnama">
          <rect width="340" height="160" rx="12" fill="#070d24" />
          <text x="170" y="26" fill="#7dd3fc" font-size="12" text-anchor="middle" font-weight="bold">Sinar Matahari → → →</text>
          <circle cx="130" cy="88" r="22" fill="#38bdf8" />
          <text x="130" y="128" fill="#bae6fd" font-size="11" text-anchor="middle">Bumi</text>
          <circle cx="240" cy="88" r="16" fill="#fef08a" stroke="#fbbf24" stroke-width="2" />
          <text x="240" y="124" fill="#fde68a" font-size="11" text-anchor="middle">Bulan (Oposisi 180°)</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 340 160" role="img" aria-label="Skema urutan planet dan Sabuk Asteroid">
        <rect width="340" height="160" rx="12" fill="#070d24" />
        <circle cx="24" cy="80" r="18" fill="#fbbf24" />
        <circle cx="62" cy="80" r="5" fill="#9ca3af" /><text x="62" y="102" fill="#cbd5e1" font-size="10" text-anchor="middle">1</text>
        <circle cx="88" cy="80" r="7" fill="#fbbf24" /><text x="88" y="102" fill="#cbd5e1" font-size="10" text-anchor="middle">2</text>
        <circle cx="116" cy="80" r="8" fill="#38bdf8" /><text x="116" y="102" fill="#cbd5e1" font-size="10" text-anchor="middle">3</text>
        <circle cx="144" cy="80" r="6" fill="#ef4444" /><text x="144" y="102" fill="#cbd5e1" font-size="10" text-anchor="middle">4</text>
        <line x1="168" y1="24" x2="168" y2="136" stroke="#fcd34d" stroke-width="4" stroke-dasharray="4 4" />
        <text x="168" y="18" fill="#fcd34d" font-size="10" text-anchor="middle">Sabuk Asteroid</text>
        <circle cx="204" cy="80" r="14" fill="#fdba74" /><text x="204" y="108" fill="#cbd5e1" font-size="10" text-anchor="middle">5</text>
        <circle cx="244" cy="80" r="11" fill="#fde68a" /><text x="244" y="108" fill="#cbd5e1" font-size="10" text-anchor="middle">6</text>
        <circle cx="280" cy="80" r="9" fill="#67e8f9" /><text x="280" y="108" fill="#cbd5e1" font-size="10" text-anchor="middle">7</text>
        <circle cx="312" cy="80" r="9" fill="#3b82f6" /><text x="312" y="108" fill="#cbd5e1" font-size="10" text-anchor="middle">8</text>
      </svg>`;
  }

  function startQuizGame() {
    quiz = {
      questions: shuffleArray(QUIZ_BANK),
      index: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      maxStreak: 1,
      timer: 20,
      intervalId: null,
      answered: false,
      left5050: 2,
      leftHint: 2
    };
    $("quiz-active-box").classList.remove("hidden");
    $("quiz-result-box").classList.add("hidden");
    renderQuizQuestion();
  }

  function stopQuizTimer() {
    if (quiz.intervalId) {
      clearInterval(quiz.intervalId);
      quiz.intervalId = null;
    }
  }

  function renderQuizQuestion() {
    stopQuizTimer();
    const q = quiz.questions[quiz.index];
    quiz.answered = false;
    quiz.timer = 20;

    $("quiz-progress").textContent = `${quiz.index + 1}/${quiz.questions.length}`;
    $("quiz-score").textContent = quiz.score;
    $("quiz-streak").textContent = `🔥 x${Math.max(1, quiz.streak)}`;
    $("quiz-topic").textContent = q.topic;
    $("quiz-question-text").textContent = q.question;
    $("quiz-hint-box").classList.add("hidden");
    $("quiz-explanation").classList.add("hidden");
    $("btn-quiz-next").classList.add("hidden");

    $("count-5050").textContent = quiz.left5050;
    $("count-hint").textContent = quiz.leftHint;
    $("btn-lifeline-5050").disabled = quiz.left5050 <= 0;
    $("btn-lifeline-hint").disabled = quiz.leftHint <= 0;

    const bodyEl = document.querySelector(".quiz-body");
    const diagCol = $("quiz-diagram-col");
    if (q.diagram) {
      bodyEl.classList.add("has-diagram");
      diagCol.classList.remove("hidden");
      $("quiz-diagram-box").innerHTML = getDiagramSvg(q.diagram);
    } else {
      bodyEl.classList.remove("has-diagram");
      diagCol.classList.add("hidden");
    }

    const optsEl = $("quiz-options");
    optsEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.type = "button";
      btn.dataset.idx = String(idx);
      btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => handleQuizAnswer(idx));
      optsEl.appendChild(btn);
    });

    updateQuizTimerDisplay();
    quiz.intervalId = setInterval(() => {
      quiz.timer -= 1;
      updateQuizTimerDisplay();
      if (quiz.timer <= 0) {
        stopQuizTimer();
        handleQuizAnswer(-1); // Waktu habis
      }
    }, 1000);
  }

  function updateQuizTimerDisplay() {
    $("quiz-timer-text").textContent = quiz.timer;
    $("quiz-timer-fill").style.width = `${(quiz.timer / 20) * 100}%`;
  }

  function handleQuizAnswer(selectedIdx) {
    if (quiz.answered) return;
    quiz.answered = true;
    stopQuizTimer();

    const q = quiz.questions[quiz.index];
    const buttons = $("quiz-options").querySelectorAll(".option-btn");
    buttons.forEach((b) => { b.disabled = true; });
    $("btn-lifeline-5050").disabled = true;
    $("btn-lifeline-hint").disabled = true;

    const isCorrect = selectedIdx === q.answer;
    if (isCorrect) {
      playTone("success");
      quiz.correctCount += 1;
      quiz.streak += 1;
      quiz.maxStreak = Math.max(quiz.maxStreak, quiz.streak);
      const pts = (100 + quiz.timer * 5) * Math.min(3, quiz.streak);
      quiz.score += pts;
      buttons[selectedIdx].classList.add("correct");
      $("quiz-exp-title").textContent = `✅ Benar! (+${pts} poin)`;
    } else {
      playTone("error");
      quiz.streak = 0;
      if (selectedIdx >= 0 && buttons[selectedIdx]) {
        buttons[selectedIdx].classList.add("wrong");
      }
      buttons[q.answer].classList.add("correct");
      $("quiz-exp-title").textContent = selectedIdx === -1 ? "⏱️ Waktu Habis!" : "❌ Kurang Tepat";
    }

    $("quiz-score").textContent = quiz.score;
    $("quiz-streak").textContent = `🔥 x${Math.max(1, quiz.streak)}`;
    $("quiz-exp-text").textContent = q.explanation;
    $("quiz-explanation").classList.remove("hidden");
    $("btn-quiz-next").textContent = quiz.index === quiz.questions.length - 1 ? "Lihat Hasil Akhir →" : "Soal Berikutnya →";
    $("btn-quiz-next").classList.remove("hidden");
  }

  function finishQuizGame() {
    stopQuizTimer();
    $("quiz-active-box").classList.add("hidden");
    $("quiz-result-box").classList.remove("hidden");

    const total = quiz.questions.length;
    const pct = Math.round((quiz.correctCount / total) * 100);
    const earnedXp = quiz.correctCount * 18 + (pct >= 80 ? 50 : 0);

    if (pct > progress.bestQuizPct) progress.bestQuizPct = pct;
    if (pct >= 80) unlockBadge("quiz_champion");
    addXP(earnedXp);

    $("quiz-result-medal").textContent = pct >= 80 ? "🏆" : pct >= 60 ? "🥈" : "🌠";
    $("quiz-result-title").textContent = pct >= 80 ? "Luar Biasa! Ilmuwan Antariksa!" : "Bagus! Terus Berlatih!";
    $("quiz-result-summary").textContent = `Kamu menjawab benar ${quiz.correctCount} dari ${total} soal IPA Tata Surya dengan total skor ${quiz.score}.`;
    $("res-quiz-pct").textContent = `${pct}%`;
    $("res-quiz-correct").textContent = `${quiz.correctCount}/${total}`;
    $("res-quiz-streak").textContent = `x${quiz.maxStreak}`;
    $("res-quiz-xp").textContent = `+${earnedXp} XP`;
  }

  function setupQuizEvents() {
    $("btn-lifeline-5050").addEventListener("click", () => {
      if (quiz.answered || quiz.left5050 <= 0) return;
      const q = quiz.questions[quiz.index];
      const wrongIndices = [0, 1, 2, 3].filter((i) => i !== q.answer);
      const toHide = shuffleArray(wrongIndices).slice(0, 2);
      const btns = $("quiz-options").querySelectorAll(".option-btn");
      toHide.forEach((i) => {
        btns[i].classList.add("eliminated");
        btns[i].disabled = true;
      });
      quiz.left5050 -= 1;
      $("count-5050").textContent = quiz.left5050;
      $("btn-lifeline-5050").disabled = true;
      playTone("click");
    });

    $("btn-lifeline-hint").addEventListener("click", () => {
      if (quiz.answered || quiz.leftHint <= 0) return;
      const q = quiz.questions[quiz.index];
      $("quiz-hint-box").textContent = `💡 Petunjuk: ${q.hint}`;
      $("quiz-hint-box").classList.remove("hidden");
      quiz.leftHint -= 1;
      $("count-hint").textContent = quiz.leftHint;
      $("btn-lifeline-hint").disabled = true;
      playTone("click");
    });

    $("btn-quiz-next").addEventListener("click", () => {
      if (quiz.index + 1 < quiz.questions.length) {
        quiz.index += 1;
        renderQuizQuestion();
      } else {
        finishQuizGame();
      }
    });

    $("btn-quiz-retry").addEventListener("click", startQuizGame);
    $("btn-quiz-home").addEventListener("click", () => showScreen("home"));
  }

  // ==================== 9. MODE 4: LAB SIMULASI ORBIT & GERHANA ====================
  let labRunning = false;
  let labPaused = false;
  let labSpeed = 1;
  let labTime = 0;
  let selectedBodyId = "earth";
  let labBodyPositions = [];

  function initLabScreen() {
    renderLabBodyPills();
    selectLabBody(selectedBodyId);
    labRunning = true;
    requestAnimationFrame(drawSolarLabTick);
    renderEclipseLab();
  }

  function renderLabBodyPills() {
    const wrap = $("lab-body-pills");
    wrap.innerHTML = "";
    const list = [EXTRA_BODIES.sun, ...PLANETS, EXTRA_BODIES.belt, EXTRA_BODIES.comet];
    list.forEach((body) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `body-pill ${body.id === selectedBodyId ? "active" : ""}`;
      btn.textContent = body.name;
      btn.addEventListener("click", () => {
        playTone("click");
        selectLabBody(body.id);
      });
      wrap.appendChild(btn);
    });
  }

  function selectLabBody(id) {
    selectedBodyId = id;
    const body = EXTRA_BODIES[id] || PLANETS.find((p) => p.id === id) || PLANETS[2];

    if (!progress.inspectedBodies.includes(id)) {
      progress.inspectedBodies.push(id);
      addXP(10);
      if (progress.inspectedBodies.length >= 6) {
        unlockBadge("fact_collector");
      }
      saveProgress();
    }

    document.querySelectorAll(".body-pill").forEach((el) => {
      el.classList.toggle("active", el.textContent === body.name);
    });

    $("lab-fact-card").innerHTML = `
      <div class="fact-header">
        <span class="planet-orb ${body.hasRing ? "has-ring" : ""}" style="background:${body.gradient || body.color}; width:38px; height:38px;"></span>
        <div>
          <span class="fact-type">${body.type}</span>
          <h3>${body.name}</h3>
        </div>
      </div>
      <div class="fact-specs">
        <div class="spec-item"><span>Jarak Matahari</span><strong>${body.distance}</strong></div>
        <div class="spec-item"><span>Diameter</span><strong>${body.diameter}</strong></div>
        <div class="spec-item"><span>Kala Rotasi</span><strong>${body.rotation}</strong></div>
        <div class="spec-item"><span>Kala Revolusi</span><strong>${body.revolution}</strong></div>
        <div class="spec-item"><span>Satelit</span><strong>${body.moons}</strong></div>
        <div class="spec-item"><span>Suhu</span><strong>${body.temp}</strong></div>
      </div>
      <div class="fact-fun">💡 <strong>Fakta Sains:</strong> ${body.fact}</div>
    `;
  }

  function drawSolarLabTick() {
    if (!labRunning) return;
    const canvas = $("solar-lab-canvas");
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    if (!labPaused) {
      labTime += 0.016 * labSpeed;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const showOrbits = $("sim-show-orbits").checked;
    const showBelt = $("sim-show-belt").checked;
    labBodyPositions = [];

    // Sabuk asteroid (antara Mars r=124 dan Jupiter r=168)
    if (showBelt) {
      ctx.fillStyle = "rgba(168, 162, 158, 0.55)";
      for (let i = 0; i < 110; i++) {
        const ang = (i / 110) * Math.PI * 2 + labTime * 0.14;
        const rad = 142 + (i % 7) * 2.1;
        ctx.fillRect(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.86, 2, 2);
      }
    }

    // Orbit & Planet
    for (const p of PLANETS) {
      const rx = p.orbitRadius;
      const ry = p.orbitRadius * 0.86;
      if (showOrbits) {
        ctx.strokeStyle = p.id === selectedBodyId ? "rgba(56, 189, 248, 0.65)" : "rgba(148, 179, 255, 0.18)";
        ctx.lineWidth = p.id === selectedBodyId ? 1.8 : 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const angle = labTime * p.speed + p.order * 0.9;
      const px = cx + Math.cos(angle) * rx;
      const py = cy + Math.sin(angle) * ry;
      labBodyPositions.push({ id: p.id, x: px, y: py, r: Math.max(12, p.radiusPx + 5) });

      drawCanvasPlanet(ctx, px, py, p.radiusPx, p);
      if (p.id === selectedBodyId) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, p.radiusPx + 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Komet berorbit elips dengan ekor menjauhi Matahari
    const cometAngle = labTime * 0.7;
    const cometX = cx + 65 + Math.cos(cometAngle) * 245;
    const cometY = cy + Math.sin(cometAngle) * 115;
    const awayAng = Math.atan2(cometY - cy, cometX - cx);
    ctx.strokeStyle = "rgba(125, 211, 252, 0.65)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cometX, cometY);
    ctx.lineTo(cometX + Math.cos(awayAng) * 32, cometY + Math.sin(awayAng) * 32);
    ctx.stroke();
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.arc(cometX, cometY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    labBodyPositions.push({ id: "comet", x: cometX, y: cometY, r: 16 });

    // Matahari di pusat
    const sunGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 28);
    sunGrad.addColorStop(0, "#fef9c3");
    sunGrad.addColorStop(0.55, "#fbbf24");
    sunGrad.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fill();
    labBodyPositions.push({ id: "sun", x: cx, y: cy, r: 24 });

    requestAnimationFrame(drawSolarLabTick);
  }

  // Simulator Fase Bulan & Gerhana
  function renderEclipseLab() {
    const angleDeg = Number($("moon-angle-slider").value);
    const aligned = $("eclipse-align-toggle").checked;
    $("moon-angle-val").textContent = `${angleDeg}°`;

    const canvas = $("eclipse-canvas");
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const sunX = 55;
    const sunY = h / 2;
    const earthX = 370;
    const earthY = h / 2;
    const orbitR = 128;

    // Sinar Matahari sejajar dari kiri
    ctx.strokeStyle = "rgba(253, 224, 71, 0.18)";
    ctx.lineWidth = 1.5;
    for (let y = 40; y < h; y += 26) {
      ctx.beginPath();
      ctx.moveTo(sunX + 30, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    // Matahari
    const sGrad = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 42);
    sGrad.addColorStop(0, "#fef9c3");
    sGrad.addColorStop(0.7, "#f59e0b");
    sGrad.addColorStop(1, "rgba(234,88,12,0)");
    ctx.fillStyle = sGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.font = "12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Matahari", sunX, sunY + 56);

    // Lintasan orbit Bulan
    ctx.strokeStyle = "rgba(148, 179, 255, 0.3)";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(earthX, earthY, orbitR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Posisi Bulan (0° = di antara Matahari dan Bumi -> kiri Bumi)
    const rad = (angleDeg * Math.PI) / 180;
    const moonX = earthX - Math.cos(rad) * orbitR;
    const moonY = earthY - Math.sin(rad) * orbitR;

    const isSolarEclipse = aligned && (angleDeg <= 7 || angleDeg >= 353);
    const isLunarEclipse = aligned && Math.abs(angleDeg - 180) <= 7;

    // Bayangan Umbra Bumi ke kanan
    ctx.fillStyle = isLunarEclipse ? "rgba(15, 23, 42, 0.78)" : "rgba(15, 23, 42, 0.48)";
    ctx.beginPath();
    ctx.moveTo(earthX, earthY - 26);
    ctx.lineTo(w, earthY - 12);
    ctx.lineTo(w, earthY + 12);
    ctx.lineTo(earthX, earthY + 26);
    ctx.closePath();
    ctx.fill();

    // Bayangan Bulan saat Gerhana Matahari
    if (isSolarEclipse) {
      ctx.fillStyle = "rgba(2, 6, 23, 0.82)";
      ctx.beginPath();
      ctx.moveTo(moonX, moonY - 11);
      ctx.lineTo(earthX, earthY - 3);
      ctx.lineTo(earthX, earthY + 3);
      ctx.lineTo(moonX, moonY + 11);
      ctx.closePath();
      ctx.fill();
    }

    // Bumi
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(earthX, earthY, 26, 0, Math.PI * 2);
    ctx.fill();
    // Sisi gelap Bumi (kanan)
    ctx.fillStyle = "rgba(2, 6, 23, 0.55)";
    ctx.beginPath();
    ctx.arc(earthX, earthY, 26, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.fillStyle = "#bae6fd";
    ctx.fillText("Bumi", earthX, earthY + 42);

    // Bulan
    ctx.fillStyle = isLunarEclipse ? "#b91c1c" : "#e2e8f0";
    ctx.beginPath();
    ctx.arc(moonX, moonY, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText("Bulan", moonX, moonY - 16);

    // Preview fase Bulan dari Bumi
    drawMoonPhasePreview(angleDeg, isLunarEclipse);

    // Nama fase & status gerhana
    const phaseName = getMoonPhaseName(angleDeg);
    $("eclipse-phase-name").textContent = phaseName;

    if (isSolarEclipse) {
      $("eclipse-status-title").textContent = "🌑 Terjadi GERHANA MATAHARI!";
      $("eclipse-status-desc").textContent = "Bulan berada tepat di antara Matahari dan Bumi (0° sejajar ekliptika), sehingga bayangan umbra/penumbra Bulan jatuh ke permukaan Bumi.";
      progress.sawSolarEclipse = true;
    } else if (isLunarEclipse) {
      $("eclipse-status-title").textContent = "🌕 Terjadi GERHANA BULAN TOTAL!";
      $("eclipse-status-desc").textContent = "Bumi berada di antara Matahari dan Bulan (180° sejajar ekliptika). Bulan masuk ke bayangan inti (umbra) Bumi dan sering tampak kemerahan.";
      progress.sawLunarEclipse = true;
    } else {
      $("eclipse-status-title").textContent = `Fase: ${phaseName}`;
      $("eclipse-status-desc").textContent = aligned
        ? "Geser sudut ke 0° untuk melihat Gerhana Matahari atau ke 180° untuk melihat Gerhana Bulan."
        : "Bidang orbit Bulan sedang miring (±5° dari ekliptika), sehingga bayangan tidak saling menutupi meski berada di 0° atau 180°.";
    }

    if (progress.sawSolarEclipse && progress.sawLunarEclipse && !progress.badges.includes("eclipse_scientist")) {
      addXP(40);
      unlockBadge("eclipse_scientist");
    }
  }

  function getMoonPhaseName(deg) {
    if (deg < 15 || deg >= 345) return "Bulan Baru (New Moon)";
    if (deg < 75) return "Sabit Awal (Waxing Crescent)";
    if (deg < 105) return "Kuartir Awal (First Quarter)";
    if (deg < 165) return "Cembung Awal (Waxing Gibbous)";
    if (deg < 195) return "Bulan Purnama (Full Moon)";
    if (deg < 255) return "Cembung Akhir (Waning Gibbous)";
    if (deg < 285) return "Kuartir Akhir (Last Quarter)";
    return "Sabit Akhir (Waning Crescent)";
  }

  function drawMoonPhasePreview(angleDeg, isLunarEclipse) {
    const c = $("moon-phase-canvas");
    const ctx = c.getContext("2d");
    const cx = 60, cy = 60, r = 42;
    ctx.clearRect(0, 0, 120, 120);

    // Dasar gelap
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Fraksi iluminasi: 0 pada 0°, 1 pada 180°
    const rad = (angleDeg * Math.PI) / 180;
    const illum = (1 - Math.cos(rad)) / 2;
    ctx.fillStyle = isLunarEclipse ? "#991b1b" : "#fef08a";

    for (let dy = -r; dy <= r; dy++) {
      const halfW = Math.sqrt(r * r - dy * dy);
      const litW = halfW * 2 * illum;
      const startX = angleDeg <= 180 ? cx + halfW - litW : cx - halfW;
      ctx.fillRect(startX, cy + dy, litW, 1);
    }
  }

  function setupLabEvents() {
    $("tab-sim-solar").addEventListener("click", () => {
      $("lab-panel-solar").classList.remove("hidden");
      $("lab-panel-eclipse").classList.add("hidden");
      $("tab-sim-solar").className = "btn btn-primary btn-sm";
      $("tab-sim-eclipse").className = "btn btn-glass btn-sm";
    });
    $("tab-sim-eclipse").addEventListener("click", () => {
      $("lab-panel-solar").classList.add("hidden");
      $("lab-panel-eclipse").classList.remove("hidden");
      $("tab-sim-eclipse").className = "btn btn-primary btn-sm";
      $("tab-sim-solar").className = "btn btn-glass btn-sm";
      renderEclipseLab();
    });

    $("btn-sim-play").addEventListener("click", () => {
      labPaused = !labPaused;
      $("btn-sim-play").textContent = labPaused ? "▶ Putar" : "⏸ Jeda";
    });
    $("sim-speed").addEventListener("input", (e) => {
      labSpeed = Number(e.target.value);
      $("sim-speed-val").textContent = `${labSpeed.toFixed(1)}x`;
    });

    $("solar-lab-canvas").addEventListener("click", (e) => {
      const rect = e.target.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (e.target.width / rect.width);
      const y = (e.clientY - rect.top) * (e.target.height / rect.height);
      for (let i = labBodyPositions.length - 1; i >= 0; i--) {
        const b = labBodyPositions[i];
        const dx = x - b.x;
        const dy = y - b.y;
        if (dx * dx + dy * dy <= b.r * b.r) {
          playTone("click");
          selectLabBody(b.id);
          return;
        }
      }
    });

    $("moon-angle-slider").addEventListener("input", renderEclipseLab);
    $("eclipse-align-toggle").addEventListener("change", renderEclipseLab);
    document.querySelectorAll(".eclipse-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("moon-angle-slider").value = btn.dataset.angle;
        playTone("click");
        renderEclipseLab();
      });
    });
  }

  // ==================== 10. MODAL LENCANA & INISIALISASI ====================
  function openBadgesModal() {
    $("cert-player-name").textContent = progress.playerName;
    $("cert-rank").textContent = getRankTitle(progress.xp);
    $("cert-xp").textContent = `${progress.xp} XP`;

    const grid = $("badges-grid");
    grid.innerHTML = "";
    BADGES_DEF.forEach((b) => {
      const unlocked = progress.badges.includes(b.id);
      const card = document.createElement("div");
      card.className = `badge-item ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <span class="badge-icon">${b.icon}</span>
        <strong>${b.title}</strong>
        <small>${unlocked ? "✅ " + b.desc : "🔒 " + b.desc}</small>
      `;
      grid.appendChild(card);
    });
    $("modal-badges").classList.remove("hidden");
  }

  function initApp() {
    initStarfield();
    updateHudAndHome();
    setupClassifyZones();
    setupArcadeControls();
    setupQuizEvents();
    setupLabEvents();

    // Navigasi menu
    document.querySelectorAll(".launch-mode").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("click");
        showScreen(btn.dataset.target);
      });
    });
    $("btn-home-logo").addEventListener("click", () => showScreen("home"));
    $("btn-back-home").addEventListener("click", () => showScreen("home"));
    $("btn-orbit-reset").addEventListener("click", initOrbitGame);

    $("btn-save-name").addEventListener("click", () => {
      const val = $("input-player-name").value.trim();
      progress.playerName = val || "Astronaut Muda";
      saveProgress();
      playTone("success");
    });

    $("btn-sound").addEventListener("click", () => {
      progress.soundEnabled = !progress.soundEnabled;
      saveProgress();
      if (progress.soundEnabled) playTone("click");
    });

    $("btn-badges").addEventListener("click", openBadgesModal);
    $("btn-close-badges").addEventListener("click", () => $("modal-badges").classList.add("hidden"));
    $("modal-badges").addEventListener("click", (e) => {
      if (e.target === $("modal-badges")) $("modal-badges").classList.add("hidden");
    });
    $("btn-print-cert").addEventListener("click", () => window.print());
    $("btn-reset-progress").addEventListener("click", () => {
      progress = { ...defaultProgress };
      saveProgress();
      openBadgesModal();
    });
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
