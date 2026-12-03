/**
 * Konfigurasi Utama Undangan Pernikahan
 * -------------------------------------
 * Edit file ini saja untuk mengubah seluruh isi undangan:
 * nama mempelai, tanggal, lokasi, rekening, galeri, maupun nomor WhatsApp RSVP.
 */
export const weddingData = {
  city: 'Tangerang',

  couple: {
    // Urutan tampilan di sampul & judul: Viona & Vicky
    firstShort: 'Viona',
    secondShort: 'Vicky',
    brideShort: 'Viona',
    groomShort: 'Vicky',
    brideFull: 'Viona Mayanda',
    groomFull: 'Vicky Reyvalino',
    brideParents: 'Putri dari Bapak ... & Ibu ...',
    groomParents: 'Putra dari Bapak ... & Ibu ...',
    brideInstagram: '@vionamayanda',
    groomInstagram: '@vickyreyvalino',
    hashtag: '#VionaVicky',
  },

  date: {
    displayDots: '21 . 05 . 2027',
    displayFull: 'Jumat, 21 Mei 2027',
    // Format ISO untuk Countdown Timer & Add to Calendar (WIB = +07:00)
    isoStart: '2027-05-21T08:00:00+07:00',
    isoEnd: '2027-05-21T15:00:00+07:00',
  },

  quote: {
    text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
    source: 'Q.S Ar-Rum : 21',
  },

  greeting: {
    salam: 'Assalamualaikum Warahmatullaahi Wabarakaatuh',
    intro:
      'Dengan memohon rahmat dan ridho Allah Swt., kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami:',
  },

  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      day: 'Jumat',
      date: '21 Mei 2027',
      time: '08.00 – 10.00 WIB',
      venue: 'Tangerang',
      address: 'Tangerang, Banten (Lihat titik lokasi lengkap di Google Maps)',
      mapsUrl: 'https://maps.app.goo.gl/ZpWaHpR12XFVcVR3A',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      day: 'Jumat',
      date: '21 Mei 2027',
      time: '11.00 – 15.00 WIB',
      venue: 'Tangerang',
      address: 'Tangerang, Banten (Lihat titik lokasi lengkap di Google Maps)',
      mapsUrl: 'https://maps.app.goo.gl/ZpWaHpR12XFVcVR3A',
    },
  ],

  loveStory: [
    {
      year: '2022',
      title: 'Awal Perjumpaan',
      description:
        'Pertemuan sederhana yang menjadi awal dari perbincangan hangat dan cerita panjang yang tak pernah terasa singkat.',
    },
    {
      year: '2024',
      title: 'Menyatukan Langkah',
      description:
        'Melewati berbagai musim bersama mengajarkan kami arti saling menjaga, mendengar, dan bertumbuh dengan satu visi yang sama.',
    },
    {
      year: '2025',
      title: 'Lamaran & Restu Keluarga',
      description:
        'Di hadapan kedua keluarga besar, kami mengikat janji dalam prosesi lamaran penuh kehangatan dan doa restu.',
    },
    {
      year: '2026',
      title: 'Menuju Hari Bahagia',
      description:
        'Dengan izin Allah Swt., kami siap melangkah ke babak baru kehidupan sebagai pasangan suami istri.',
    },
  ],

  images: {
    coverCouple: '',
    jogloScene: '/images/waterfall-joglo-scene.jpg',
    gebyokArch: '/images/gebyok-arch.jpg',
    groom: '',
    bride: '',
    gallery: [
      {
        src: '/images/waterfall-joglo-scene.jpg',
        alt: 'Ilustrasi Air Terjun dan Rumah Joglo klasik Jawa',
        caption: 'Nuansa Adat Jawa — Air Terjun & Joglo',
      },
      {
        src: '/images/gebyok-arch.jpg',
        alt: 'Gebyok ukir kayu jati khas adat Jawa',
        caption: 'Keagungan Ukir Gebyok Jawa',
      },
      {
        src: '',
        variant: 'couple',
        alt: 'Potret studio Viona dan Vicky berbusana adat Jawa sogan',
        caption: 'Viona & Vicky',
      },
      {
        src: '',
        variant: 'bride',
        alt: 'Potret mempelai wanita Viona Mayanda dengan latar gebyok ukir',
        caption: 'Viona Mayanda',
      },
      {
        src: '',
        variant: 'groom',
        alt: 'Potret mempelai pria Vicky Reyvalino dengan latar gebyok ukir',
        caption: 'Vicky Reyvalino',
      },
    ],
  },

  gifts: {
    intro:
      'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila hendak memberikan tanda kasih, dapat disalurkan melalui:',
    accounts: [
      {
        bank: 'Bank Mandiri',
        number: '1760004030258',
        holder: 'Vicky Reyvalino',
      },
    ],
    shippingAddress: {
      recipient: 'Viona & Vicky',
      address: 'Tangerang, Banten',
    },
  },

  // Opsional: ganti nomor WA (format 628xxx tanpa + atau spasi) agar tombol "Kirim via WhatsApp" mengarah ke nomor Anda
  rsvpWhatsappNumber: '6281234567890',

  // Taruh file MP3 "Banda Neira - Sampai Jadi Debu" di: public/music/sampai-jadi-debu.mp3
  // Jika file belum ditaruh, otomatis memakai melodi instrumental lembut sebagai fallback.
  music: {
    title: 'Banda Neira – Sampai Jadi Debu',
    customAudioUrl: '/music/sampai-jadi-debu.mp3',
  },

  // Daftar ucapan awal dikosongkan
  initialWishes: [],
};
