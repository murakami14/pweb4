const alumni = [
  { nama: 'Arthur Morgan', jurusan: 'Teknik Sipil', tahun: 2020, pekerjaan: 'Project Supervisor di perusahaan konstruksi', keahlian: 'Manajemen proyek dan survei lapangan' },
  { nama: 'Rebecca Chambers', jurusan: 'Sistem Informasi', tahun: 2022, pekerjaan: 'Data Analyst di perusahaan riset kesehatan', keahlian: 'Analisis data dan pengelolaan informasi' },
  { nama: 'Leon S Kennedy', jurusan: 'Teknik Informatika', tahun: 2022, pekerjaan: 'Cybersecurity Analyst di lembaga pemerintahan', keahlian: 'Keamanan jaringan dan digital forensics' },
  { nama: 'Sherry Birkin', jurusan: 'Teknik Sipil', tahun: 2024, pekerjaan: 'Site Engineer di kontraktor bangunan', keahlian: 'Perencanaan dan pengawasan konstruksi' },
  { nama: 'Nathan Drake', jurusan: 'Teknik Informatika', tahun: 2020, pekerjaan: 'Backend Developer di perusahaan fintech', keahlian: 'Database dan pengembangan aplikasi' },
  { nama: 'Lara Croft', jurusan: 'Sistem Informasi', tahun: 2020, pekerjaan: 'GIS Analyst di lembaga konservasi', keahlian: 'Pemetaan digital dan pengolahan data geografis' },
  { nama: 'Claire Redfield', jurusan: 'Desain Komunikasi Visual', tahun: 2022, pekerjaan: 'Visual Designer di organisasi kemanusiaan', keahlian: 'Desain kampanye dan komunikasi visual' },
  { nama: 'Ada Wong', jurusan: 'Teknik Informatika', tahun: 2022, pekerjaan: 'Information Security Consultant', keahlian: 'Keamanan informasi dan penetration testing' },
  { nama: 'Lousie Bridges', jurusan: 'Sistem Informasi', tahun: 2024, pekerjaan: 'Logistics & Expedition Specialist di Drawbridge', keahlian: 'Manajemen logistik, navigasi wilayah, survival skills, pemetaan rute, penanganan situasi darurat' },
  { nama: 'James Sunderland', jurusan: 'Sistem Informasi', tahun: 2020, pekerjaan: 'Business Analyst di perusahaan teknologi', keahlian: 'Analisis sistem, pengolahan data, problem solving' },
  { nama: 'Mary-Beth Gaskill', jurusan: 'Desain Komunikasi Visual', tahun: 2024, pekerjaan: 'Creative Writer di perusahaan media kreatif', keahlian: 'Penulisan kreatif, storytelling, copywriting' },
  { nama: 'Connor', jurusan: 'Teknik Informatika', tahun: 2022, pekerjaan: 'AI Systems Engineer di perusahaan teknologi', keahlian: 'Artificial Intelligence, machine learning, pemrograman, analisis algoritma' }
];

const daftar = document.getElementById('daftar');
const cari = document.getElementById('cari');
const info = document.getElementById('info');
const menuJurusan = document.getElementById('jurusan');
const urut = document.getElementById('urut');
let jurusanAktif = 'Semua';

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

function inisial(nama) {
  return nama.split(' ').slice(0, 2).map(function (k) { return k[0]; }).join('').toUpperCase();
}

function tampilkan() {
  const kata = cari.value.trim().toLowerCase();

  const hasil = alumni.filter(function (a) {
    const cocokKata = a.nama.toLowerCase().includes(kata) || a.jurusan.toLowerCase().includes(kata) || a.keahlian.toLowerCase().includes(kata);
    const cocokJurusan = jurusanAktif === 'Semua' || a.jurusan === jurusanAktif;
    return cocokKata && cocokJurusan;
    });
  
    const pilihan = urut.value;
if (pilihan === 'nama-az') {
  hasil.sort(function (x, y) { return x.nama.localeCompare(y.nama); });
} else if (pilihan === 'nama-za') {
  hasil.sort(function (x, y) { return y.nama.localeCompare(x.nama); });
} else if (pilihan === 'tahun-baru') {
  hasil.sort(function (x, y) { return y.tahun - x.tahun; });
} else if (pilihan === 'tahun-lama') {
  hasil.sort(function (x, y) { return x.tahun - y.tahun; });
}

  daftar.innerHTML = '';
  hasil.forEach(function (a) {
    const kartu = buat('article', 'alumni');
    const teks = buat('div');
    teks.append(
      buat('h3', '', a.nama),
      buat('span', 'label', a.jurusan),
      buat('p', '', 'Tahun lulus: ' + a.tahun),
      buat('p', '', 'Pekerjaan: ' + a.pekerjaan),
      buat('p', '', 'Keahlian: ' + a.keahlian)
    );
    kartu.append(buat('div', 'avatar', inisial(a.nama)), teks);
    daftar.append(kartu);
  });

  info.textContent = hasil.length
    ? 'Menampilkan ' + hasil.length + ' dari ' + alumni.length + ' alumni'
    : 'Alumni tidak ditemukan.';
}

function buatMenuJurusan() {
  const semua = ['Semua'].concat([...new Set(alumni.map(function (a) { return a.jurusan; }))]);

  semua.forEach(function (nama) {
    const li = buat('li');
    const tombol = buat('button', '', nama);
    tombol.type = 'button';
    tombol.setAttribute('aria-pressed', nama === jurusanAktif);

    tombol.addEventListener('click', function () {
      jurusanAktif = nama;
      menuJurusan.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.textContent === nama);
      });
      tampilkan();
    });

    li.append(tombol);
    menuJurusan.append(li);
  });
}

cari.addEventListener('input', tampilkan);
urut.addEventListener('change', tampilkan);

buatMenuJurusan();
tampilkan();
