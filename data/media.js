/* Media & sumber belajar. j = jenjang yang cocok. Tambahkan media buatan guru di MEDIA_GURU. */
const BK = "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/";
const MEDIA = [
 {judul:"My Next Words Grade 6 – Buku Siswa",jenis:"Buku resmi",j:["sd"],sumber:"Kemendikbudristek",ket:"Buku teks Bahasa Inggris Kurikulum Merdeka untuk kelas VI SD. Berisi dialog, lagu, permainan, dan latihan.",link:BK+"Inggris_BS_KLS_VI_Lc.pdf"},
 {judul:"My Next Words Grade 6 – Buku Guru",jenis:"Buku resmi",j:["sd"],sumber:"Kemendikbudristek",ket:"Panduan guru untuk buku My Next Words kelas VI: langkah mengajar, kunci jawaban, dan ide kegiatan.",link:BK+"Inggris_BG_KLS_VI_Lc.pdf"},
 {judul:"Katalog Buku SIBI (semua kelas)",jenis:"Buku resmi",j:["sd","smp","sma"],sumber:"Pusat Perbukuan",ket:"Cari buku Bahasa Inggris kelas lain, termasuk seri English for Nusantara Kids dan My Next Words untuk SD.",link:"https://buku.kemdikbud.go.id"},
 {judul:"English for Nusantara Kelas VII – Buku Siswa",jenis:"Buku resmi",j:["smp"],sumber:"Kemendikbudristek",ket:"Buku teks kelas VII Kurikulum Merdeka dengan pendekatan berbasis teks (genre-based).",link:BK+"Bahasa-Inggris-BS-KLS-VII.pdf"},
 {judul:"English for Nusantara Kelas VIII – Buku Siswa",jenis:"Buku resmi",j:["smp"],sumber:"Kemendikbudristek",ket:"Buku teks kelas VIII: teks deskriptif, recount, procedure, dan lainnya dalam konteks remaja Indonesia.",link:BK+"Bahasa-Inggris-BS-KLS-VIII-nsn.pdf"},
 {judul:"English for Nusantara Kelas VIII – Buku Guru",jenis:"Buku resmi",j:["smp"],sumber:"Kemendikbudristek",ket:"Panduan guru kelas VIII lengkap dengan langkah pembelajaran dan asesmen.",link:BK+"Bahasa-Inggris-BG-KLS-VIII-nsn.pdf"},
 {judul:"English for Nusantara Kelas IX – Buku Siswa",jenis:"Buku resmi",j:["smp"],sumber:"Kemendikbudristek",ket:"Buku teks kelas IX: sekolah, rumah, kebugaran, literasi finansial, dan kesehatan mental.",link:BK+"Inggris_BS_KLS_IX.pdf"},
 {judul:"English for Nusantara Kelas IX – Buku Guru",jenis:"Buku resmi",j:["smp"],sumber:"Kemendikbudristek",ket:"Panduan guru kelas IX.",link:BK+"Inggris_BG_KLS_IX.pdf"},
 {judul:"Work in Progress Kelas X – Buku Siswa",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Buku teks Bahasa Inggris kelas X SMA/SMK/MA Kurikulum Merdeka.",link:BK+"Bahasa-Inggris-BS-KLS-X.pdf"},
 {judul:"Work in Progress Kelas X – Buku Guru",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Panduan guru kelas X dengan pendekatan literasi multimodal.",link:BK+"Bahasa-Inggris-BG-KLS-X.pdf"},
 {judul:"English for Change Kelas XI – Buku Siswa",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Buku teks kelas XI: keterampilan disusun dari reseptif ke produktif.",link:BK+"Bahasa-Inggris-BS-KLS-XI-efc.pdf"},
 {judul:"English for Change Kelas XI – Buku Guru",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Panduan guru kelas XI.",link:BK+"Bahasa-Inggris-BG-KLS-XI-efc.pdf"},
 {judul:"Life Today Kelas XII – Buku Siswa",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Buku teks kelas XII dengan topik isu kehidupan masa kini dan lingkungan.",link:BK+"Inggris_BS_KLS_XII.pdf"},
 {judul:"Life Today Kelas XII – Buku Guru",jenis:"Buku resmi",j:["sma"],sumber:"Kemendikbudristek",ket:"Panduan guru kelas XII.",link:BK+"Inggris_BG_KLS_XII.pdf"},
 {judul:"LearnEnglish Kids",jenis:"Video & game",j:["sd"],sumber:"British Council",ket:"Lagu, cerita bergambar, video, dan game bahasa Inggris untuk anak. Gratis.",link:"https://learnenglishkids.britishcouncil.org/"},
 {judul:"Super Simple Songs",jenis:"Video & game",j:["sd"],sumber:"YouTube",ket:"Lagu anak berbahasa Inggris untuk kosakata dasar: angka, warna, hewan, anggota tubuh.",link:"https://www.youtube.com/@SuperSimpleSongs"},
 {judul:"StoryWeaver",jenis:"Bacaan",j:["sd","smp"],sumber:"Pratham Books",ket:"Ribuan buku cerita bergambar gratis berbagai level, bisa dibaca daring.",link:"https://storyweaver.org.in/"},
 {judul:"LearnEnglish Teens",jenis:"Latihan",j:["smp","sma"],sumber:"British Council",ket:"Latihan grammar, vocabulary, reading, listening, dan writing untuk remaja, lengkap dengan kuis.",link:"https://learnenglishteens.britishcouncil.org/"},
 {judul:"ELLLO",jenis:"Listening",j:["smp","sma"],sumber:"elllo.org",ket:"Ribuan audio percakapan pendek dari penutur berbagai negara, dilengkapi transkrip dan kuis.",link:"https://elllo.org/"},
 {judul:"LearnEnglish",jenis:"Latihan",j:["sma","lanjut"],sumber:"British Council",ket:"Grammar, vocabulary, dan keterampilan untuk level B1–C1 dengan latihan interaktif.",link:"https://learnenglish.britishcouncil.org/"},
 {judul:"BBC Learning English",jenis:"Listening",j:["sma","lanjut"],sumber:"BBC",ket:"Program 6 Minute English, grammar, dan kosakata berita dengan audio dan transkrip.",link:"https://www.bbc.co.uk/learningenglish/"},
 {judul:"VOA Learning English",jenis:"Listening",j:["smp","sma","lanjut"],sumber:"Voice of America",ket:"Berita dengan bahasa Inggris yang lebih lambat dan sederhana, cocok untuk latihan listening.",link:"https://learningenglish.voanews.com/"},
 {judul:"Khan Academy Grammar",jenis:"Latihan",j:["smp","sma"],sumber:"Khan Academy",ket:"Video dan latihan grammar bahasa Inggris dari dasar hingga lanjut.",link:"https://www.khanacademy.org/humanities/grammar"},
 {judul:"TED-Ed",jenis:"Video & game",j:["sma","lanjut"],sumber:"TED",ket:"Video animasi pendek tentang sains, sejarah, dan ide, cocok untuk listening dan diskusi.",link:"https://ed.ted.com/"},
 {judul:"Write & Improve",jenis:"Writing",j:["smp","sma","lanjut"],sumber:"Cambridge",ket:"Kirim tulisan bahasa Inggris dan dapatkan umpan balik otomatis gratis.",link:"https://writeandimprove.com/"},
 {judul:"Purdue OWL",jenis:"Writing",j:["lanjut"],sumber:"Purdue University",ket:"Panduan menulis akademik, struktur esai, dan gaya sitasi APA/MLA.",link:"https://owl.purdue.edu/"},
 {judul:"Cambridge Dictionary",jenis:"Kamus",j:["smp","sma","lanjut"],sumber:"Cambridge",ket:"Kamus daring lengkap dengan pelafalan audio dan contoh kalimat. Ada juga versi Inggris–Indonesia.",link:"https://dictionary.cambridge.org/"},
 {judul:"Oxford Learner’s Dictionaries",jenis:"Kamus",j:["smp","sma","lanjut"],sumber:"Oxford",ket:"Kamus untuk pelajar dengan definisi sederhana, audio, dan kosakata Oxford 3000.",link:"https://www.oxfordlearnersdictionaries.com/"},
 {judul:"TOEFL ITP",jenis:"Tes",j:["lanjut"],sumber:"ETS",ket:"Informasi resmi format TOEFL ITP dan contoh soal.",link:"https://www.ets.org/toefl/itp.html"},
 {judul:"IELTS",jenis:"Tes",j:["lanjut"],sumber:"IELTS",ket:"Informasi resmi format tes IELTS, contoh soal, dan persiapan.",link:"https://ielts.org/"},
 {judul:"Wordwall",jenis:"Video & game",j:["sd","smp","sma"],sumber:"Wordwall",ket:"Platform membuat dan memainkan game kuis kosakata. Cari ribuan aktivitas buatan guru lain.",link:"https://wordwall.net/"},
 {judul:"Quizlet",jenis:"Latihan",j:["smp","sma","lanjut"],sumber:"Quizlet",ket:"Flashcard kosakata dan mode latihan; banyak set kosakata Kurikulum Merdeka buatan guru.",link:"https://quizlet.com/"}
];
/* Media buatan guru: isi seperti contoh di bawah, lalu hapus tanda // di depannya.
   {judul:"Narrative Text: Malin Kundang", jenis:"Buatan guru", j:["smp"], sumber:"Guru", ket:"Slide Canva", link:"https://..."}, */
const MEDIA_GURU = [
];
