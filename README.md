# 🎨 Butik DEVAN — Baju Lukis & Kulot

Butik online yang **khusus menjual baju lukis tangan dan kulot premium**.

## Menjalankan versi backend (tersinkron) — disarankan
Butuh **Node.js ≥ 22** (tanpa `npm install`, tanpa dependensi):

```bash
cd "C:\Users\Lenovo\Documents\Butik Online"
node server.mjs            # http://localhost:5174  (HP satu Wi-Fi: http://<IP-laptop>:5174)
```

Satu server melayani toko (`/`), dashboard (`/admin.html`), dan API `/api/*`
dengan database SQLite di `data/butik-devan.sqlite`. Produk/pengaturan yang
diubah penjual di dashboard langsung tersinkron ke semua pembeli; stok berkurang
otomatis saat checkout. Variabel lingkungan: `PORT`, `ADMIN_PASSWORD`
(password awal `admin123` bila DB baru — ganti lewat dashboard), `DB_PATH`.

Mode statis lama tetap bisa: buka `index.html` langsung / `python -m http.server 5174`
(data hanya di browser masing-masing, tanpa sinkron).

## Deploy online (URL publik) via Render
Repo ini sudah ter-push ke GitHub (`paralegalvirtual/butik-devan`, private) dan ada
`render.yaml`, jadi deploy backend-nya 1-klik dari GitHub:

1. Daftar/masuk di render.com dengan akun GitHub yang sama.
2. **New → Blueprint** → pilih repo `butik-devan` → isi `ADMIN_PASSWORD`
   (password dashboard penjual; kosongkan = `admin123`, segera ganti).
3. Deploy → dapat URL publik `https://butik-devan-….onrender.com`
   (toko di `/`, dashboard penjual di `/admin.html`).

Keuntungan online: bisa dibagikan ke WhatsApp/Instagram, dibuka pembeli dari mana
saja (tidak harus satu Wi-Fi), dan menyala 24 jam tanpa laptop. Catatan paket
gratis Render: layanan bisa tertidur saat idle (muat pertama ±1 menit), dan
disk-nya ephemeral — database bisa ter-reset ke data awal saat deploy ulang;
untuk data permanen tambahkan Persistent Disk / naik plan berbayar.
Alternatif setara: Railway, Fly.io, atau VPS (Node 22 + `node server.mjs`).

## Tampilan ala Marketplace (Shopee/Tokopedia)
Header oranye gradien + kolom pencarian putih, header toko sederhana ala halaman
toko Shopee (avatar, nama toko, tagline Inggris, lokasi, rating & jumlah produk,
tombol Chat — **tanpa tombol +Ikuti**), langsung ke produk (tanpa hero/banner
di atas), section
**⚡ Flash Sale** dengan hitung mundur ke akhir hari dan bar progres “Terjual”, kartu
produk gaya marketplace (badge diskon “-% OFF”, harga oranye, harga coret, rating ★,
terjual, lokasi pengiriman 📍, badge “Butik ✓”), grid 5 kolom desktop / 3 tablet /
2 HP, dan navigasi bawah aplikasi HP. Profil toko kini tampil di bawah katalog.

## Tampilan HP & Tablet
Mobile-first: katalog **2 kolom di HP** (≤640px), **3 kolom di tablet** (641–1024px),
4 kolom di desktop; tombol sentuh ≥42px; **navigasi bawah** (Beranda, Koleksi, Tentang,
Keranjang+badge, Chat Admin) tampil di HP/tablet ≤900px dengan dukungan safe-area;
modal detail 1 kolom di tablet/HP agar size chart mudah dibaca; chip kategori bisa
digeser horizontal di HP. Dilengkapi bar promo (gratis ongkir/cut-off), statistik hero,
kartu kategori Baju Lukis/Kulot, peringatan stok menipis, dan bagian “Cara Belanja”.

## Spesialisasi toko

- **Baju Lukis** — atasan/tunik/kemeja yang motifnya *dilukis tangan* dengan cat tekstil
  (bukan sablon/print massal). Tiap potong unik; motif diproduksi terbatas, termasuk
  Signature DEVAN 1 pcs. Foto real picture = potong yang sama dengan yang dikirim.
- **Kulot** — celana kulot wide-leg premium (linen, scuba, twill, plisket) berpinggang
  tinggi, nyaman dan anggun, pasangan ideal untuk baju lukis.

Kategori filter hanya dua: **Baju Lukis** dan **Kulot** (+ Promo).

## Deskripsi Profil Toko (halaman utama, bagian “Tentang Kami”)
1.1 Konsep kurasi baju lukis & kulot · 1.2 Real picture (potong asli; goresan handmade
dapat berbeda halus) · 1.3 Jam admin Senin–Sabtu 08.00–20.00, cut-off 15.00, kirim
Senin–Sabtu · 1.4 Lokasi pengiriman (default Gresik, Jawa Timur) + IG/TikTok resmi ·
1.5 Retur/tukar size (maks. 3 hari; cacat wajib video unboxing tanpa jeda; khusus baju
lukis mengikuti ketersediaan potong unik).

## Deskripsi Produk (klik produk)
Bahan, **lukisan tangan & motif** (khusus baju lukis), cutting/fit, warna & ukuran
(bisa dipilih pembeli), **tabel size chart cm** (LD/PB/PL untuk baju; LP/panjang untuk
kulot), info model, dan perawatan — termasuk perawatan khusus lukisan (cuci terbalik
dengan tangan, jangan sikat area lukisan, setrika dari balik).

**Mengubah Deskripsi Tentang Kami:** buka **⚙️ Admin → Pengaturan Profil Toko** →
isi kolom *Intro Tentang Kami*, *1.1 Konsep & Kurasi*, *1.2 Real Picture*,
*1.3 Jadwal Pengiriman*, dan *1.5 Retur & Penukaran Ukuran*, lalu **Simpan Pengaturan**.
(1.4 Lokasi/IG/TikTok lewat field Lokasi, Instagram, TikTok di form yang sama.
Trik penulisan: awali baris dengan `- ` untuk bullet, `## ` untuk sub-judul,
`**teks**` untuk tebal.) Tanpa Admin, teks tersebut ada di `index.html`
bagian `<section class="profil" id="tentang">` — tetapi lewat Admin jauh lebih mudah.

## Halaman Penjual Terpisah (`admin.html`) — dengan kata sandi
Toko (`index.html`) khusus pembeli dan **tanpa tombol Admin**. Dashboard penjual
berada di halaman terpisah **`admin.html`** (tanpa tautan dari halaman toko —
penjual membuka URL-nya langsung), terkunci kata sandi:

- Password awal: **`admin123`** — ganti segera lewat field *Ganti Kata Sandi Admin*
  di form Pengaturan (minimal 6 karakter). Sesi login berlaku sampai tombol *Keluar*
  atau tab ditutup.
- Dashboard berisi statistik (total koleksi, stok menipis, total terjual, nilai stok),
  Pengaturan Profil Toko + teks Tentang Kami, dan kelola produk baju lukis/kulot.
- Catatan keamanan: ini proteksi pemisahan tampilan pada situs statis (hash demo di
  localStorage perangkat penjual). Untuk toko online sungguhan tetap perlu backend
  agar data penjual & pembeli tersinkron dan akun benar-benar aman di server.

## Dashboard HP via GitHub (setelah token terhubung)
Halaman toko di GitHub Pages memuat data dari `products.json` + `settings.json`
di repo. Dashboard (`admin.html`) di HP bisa menyimpan langsung ke repo itu
lewat GitHub Contents API — cukup masukkan token sekali:

1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate:
   Resource owner `paralegalvirtual`, Repository-only `butik-devan`,
   Permissions **Contents: Read and write** (Metadata: Read-only otomatis).
2. Di dashboard HP: Pengaturan Profil Toko → isi **Token GitHub** → **Simpan Pengaturan**
   → **Tes Koneksi GitHub** sampai muncul “GitHub terhubung”.
3. Tambah/edit produk seperti biasa — perubahan ter-commit ke repo dan tampil
   ke semua pembeli setelah Pages rebuild (±1 menit).

Token hanya tersimpan di browser HP penjual (localStorage) — jangan dibagikan;
cabut token di GitHub bila HP hilang. Catatan: checkout dari Pages tetap lokal
per browser (stok tidak terpotong terpusat); sinkron stok penuh hanya di mode
backend `server.mjs`.

## Cara mengelola (tombol ⚙️ Admin)
Edit profil toko (lokasi, jam, IG, TikTok, WA admin), tambah/edit/hapus baju lukis &
kulot lengkap dengan field lukisan dan size chart. Data tersimpan di localStorage browser.

## File
`index.html` (halaman + profil + admin) · `style.css` · `app.js` (data 8 baju lukis + 4 kulot, keranjang size/warna, checkout WhatsApp).
