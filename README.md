# PT Harvindo Sri Ananta — Official Website

Website resmi PT Harvindo Sri Ananta, dealer resmi mesin pertanian **Lovol** (combine harvester dan tractor) yang melayani petani dan kelompok tani di seluruh Indonesia.

🌐 **Live Website:** [harvindosriananta.my.id](https://www.harvindosriananta.my.id)

---

## 🛠️ Tech Stack

- **HTML5** — Struktur halaman
- **CSS3** — Styling custom (`css/style.css`)
- **Tailwind CSS** — Utility-first CSS framework (hasil compile di `css/tailwind.css` untuk beranda dan halaman produk, CDN untuk halaman artikel)
- **Vanilla JavaScript** — Interaktivitas tanpa framework (`js/script.js`)
- **GitHub Pages** — Hosting
- **Web3Forms** — Pengiriman form kontak
- **OneSignal** — Notifikasi push (hanya di halaman artikel)

---

## ✨ Fitur

- ✅ Responsive design (mobile & desktop)
- ✅ Sticky navbar dengan mobile hamburger menu dan dropdown produk
- ✅ Tombol "Hubungi Kami" langsung ke WhatsApp dan tombol WhatsApp mengambang
- ✅ Dua bahasa (Indonesia & English) lewat atribut `data-key` dan file `id.json` / `en.json`
- ✅ Galeri foto produk (auto-slide, thumbnail, lightbox) di halaman produk
- ✅ Halaman galeri dokumentasi dengan filter kategori dan lightbox
- ✅ Marquee testimoni dengan pause on hover
- ✅ Form kontak via Web3Forms
- ✅ Halaman artikel dengan search bar, pagination, tombol bagikan, dan artikel terkait
- ✅ Notifikasi push untuk artikel baru (OneSignal)
- ✅ SEO: meta tags, Open Graph, Twitter Card, canonical, `sitemap.xml`, `robots.txt`
- ✅ Structured data (JSON-LD): Article, BreadcrumbList, dan FAQPage pada artikel
- ✅ Lazy loading gambar

---

## 📁 Struktur Folder

```
/
├── index.html
├── produk-combine.html
├── produk-tractor.html
├── galeri.html
├── artikel.html              # daftar artikel
├── artikel/                  # isi tiap artikel
├── css/                      # style.css, tailwind.css
├── js/                       # script.js
├── assets/images/            # gambar dan logo
├── id.json, en.json          # teks dua bahasa
├── sitemap.xml
├── robots.txt
└── OneSignalSDKWorker.js     # service worker notifikasi push (harus di folder utama)
```

---

## 📝 Menambah Artikel Baru

Setiap artikel baru, lakukan langkah berikut:

1. Salin artikel terbaru di folder `artikel/` sebagai template, lalu ganti judul, deskripsi, tanggal, isi, FAQ, dan URL di meta, OG, dan JSON-LD.
2. Simpan cover di `assets/images/` (rasio 16:9, lebar sekitar 1200 px, di bawah 200 KB).
3. Tambahkan entry paling atas di `artikel.html`.
4. Tambahkan URL artikel di `sitemap.xml`.
5. Push ke `main`, tunggu deploy, lalu cek artikel dan gambarnya tampil.
6. Minta pengindeksan di Google Search Console.
7. Kirim notifikasi push dari dashboard OneSignal (sekali per artikel).

---

## 🚀 Cara Menjalankan Lokal

```bash
# Clone repo
git clone https://github.com/username/Harvindo-Sri-Ananta.git

# Masuk folder
cd Harvindo-Sri-Ananta

# Buka dengan Live Server di VSCode
# Klik kanan index.html → Open with Live Server
```

Catatan: notifikasi push hanya bisa dites di domain asli (HTTPS), bukan di Live Server.

---

## 📦 Deployment

Website di-hosting menggunakan **GitHub Pages** dan otomatis live setiap kali ada push ke branch `main`.

```bash
# Merge fitur ke main
git checkout main
git merge nama-branch
git push origin main
```

---

## 📬 Kontak

- 📧 Email: operational@harvindo.com
- 📱 WhatsApp: 0812-3177-3188
- 📍 Alamat: Jl. Raya Rt 01/Rw 02 Pangulah Selatan, Kec. Kota Baru, Kab. Karawang, Jawa Barat 41374
- 🌐 Website: [harvindosriananta.my.id](https://www.harvindosriananta.my.id)

---

© 2026 PT Harvindo Sri Ananta. All Rights Reserved.