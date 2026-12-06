# Portofolio Muhammad Luthfi Hilmy

Website portofolio pribadi berbasis **React (Vite) + Tailwind CSS** dengan tipografi **Hanken Grotesk & IBM Plex Mono**, tata letak bersih dengan *Asymmetric Bento Projects*, serta dukungan mode gelap & terang.

## Cara Menjalankan di Laptop

Pastikan **Node.js** sudah terpasang, lalu jalankan perintah berikut di terminal pada folder proyek ini:

```bash
# 1. Jalankan server lokal untuk melihat & mengedit langsung
npm run dev

# 2. Jalankan pengujian otomatis (Vitest)
npm test

# 3. Buat hasil build siap upload (masuk ke folder dist/)
npm run build
```

## Cara Mengubah Isi Portofolio (Tanpa Bongkar Desain)

Seluruh biodata, daftar kemampuan, proyek, dan kontak dikumpulkan di satu file saja:
👉 **`src/data/portfolioData.js`**

Beberapa hal yang paling sering diubah:

1. **Menambah / Mengubah Proyek Kuliah atau Mandiri**
   - Buka `src/data/portfolioData.js`, cari bagian `projects: [...]`.
   - Ubah `title`, `category`, `description`, `tags`, dan 3 poin `highlights`.
   - Isi `links.repo`, `links.demo`, atau `links.doc` dengan link GitHub / Figma / Google Drive kamu. Selama isinya masih `""` (kosong), tombolnya otomatis disembunyikan agar tidak ada tombol mati.

2. **Memasang Foto Profil (Opsional)**
   - Taruh file fotomu di dalam folder `public/` (buat folder `public` jika belum ada, misal `public/profile.jpg`).
   - Di `src/data/portfolioData.js`, ubah `profileImage: null` menjadi `profileImage: './profile.jpg'`.

3. **Mengganti File CV (PDF)**
   - Timpa file `public/cv-muhammad-luthfi-hilmy.pdf` dengan file PDF CV aslimu (atau sesuaikan `cvUrl` di `src/data/portfolioData.js`).

4. **Menampilkan atau Menyembunyikan IPK**
   - Di `src/data/portfolioData.js` bagian `about`, ubah `showGpa: false` menjadi `showGpa: true` jika ingin menampilkan nilai IPK.

5. **Menambahkan LinkedIn**
   - Isi `linkedinUrl` pada objek `contact` di `src/data/portfolioData.js` (link GitHub `github.com/fiyoraa` sudah aktif).

## Cara Online-kan Gratis (Deploy)

### Opsi A: Vercel (Paling Praktis)
1. Upload folder proyek ini ke repositori GitHub milikmu.
2. Buka [vercel.com](https://vercel.com), login dengan GitHub, lalu klik **Add New → Project** dan pilih repositori tersebut.
3. Klik **Deploy** — setiap kali kamu `git push` perubahan baru di `portfolioData.js`, website otomatis ter-update.

### Opsi B: GitHub Pages
Karena `vite.config.js` sudah memakai `base: './'`, hasil folder `dist/` dari perintah `npm run build` sudah kompatibel langsung untuk di-deploy ke **GitHub Pages** (baik lewat GitHub Actions *Deploy static content to Pages* maupun paket `gh-pages`).
