const alumni = [
  { nama: 'Arthur Morgan', jurusan: 'Teknik Informatika', tahun: 2020, pekerjaan: 'Frontend Developer di startup pendidikan' },
  { nama: 'Rebecca Chambers', jurusan: 'Sistem Informasi', tahun: 2024, pekerjaan: 'Data Analyst di perusahaan ritel' },
  { nama: 'Leon S Kennedy', jurusan: 'Desain Komunikasi Visual', tahun: 2024, pekerjaan: 'UI/UX Designer di agensi kreatif' },
  { nama: 'Sherry Birkin', jurusan: 'Teknik Sipil', tahun: 2024, pekerjaan: 'Site Engineer di kontraktor bangunan' },
  { nama: 'Nathan Drake', jurusan: 'Teknik Informatika', tahun: 2022, pekerjaan: 'Backend Developer di perusahaan fintech' },
  { nama: 'Lara Croft', jurusan: 'Sistem Informasi', tahun: 2022, pekerjaan: 'System Analyst di instansi pemerintah daerah' },
  { nama: 'Claire Redfield', jurusan: 'Desain Komunikasi Visual', tahun: 2024, pekerjaan: 'Motion Designer lepas' },
  { nama: 'Ada Wong', jurusan: 'Teknik Sipil', tahun: 2021, pekerjaan: 'Drafter di konsultan perencana' },
  { nama: 'Lousie Bridges', jurusan: 'Teknik Sipil', tahun: 2021, pekerjaan: 'Drafter di konsultan perencana' },
  { nama: 'James Sunderland', jurusan: 'Teknik Sipil', tahun: 2021, pekerjaan: 'Drafter di konsultan perencana' },
  { nama: 'Mary-Beth Gaskill', jurusan: 'Teknik Sipil', tahun: 2021, pekerjaan: 'Drafter di konsultan perencana' },
  { nama: 'Connor', jurusan: 'Teknik Sipil', tahun: 2021, pekerjaan: 'Drafter di konsultan perencana' },
];

const daftar = document.getElementById('daftar');
const cari = document.getElementById('cari');
const info = document.getElementById('info');
const menuJurusan = document.getElementById('jurusan');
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
    const cocokKata = a.nama.toLowerCase().includes(kata) || a.jurusan.toLowerCase().includes(kata);
    const cocokJurusan = jurusanAktif === 'Semua' || a.jurusan === jurusanAktif;
    return cocokKata && cocokJurusan;
  });

  daftar.innerHTML = '';
  hasil.forEach(function (a) {
    const kartu = buat('article', 'alumni');
    const teks = buat('div');
    teks.append(
      buat('h3', '', a.nama),
      buat('span', 'label', a.jurusan),
      buat('p', '', 'Tahun lulus: ' + a.tahun),
      buat('p', '', 'Pekerjaan: ' + a.pekerjaan)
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

buatMenuJurusan();
tampilkan();
