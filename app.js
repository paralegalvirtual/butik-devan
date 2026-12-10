"use strict";
/* Butik DEVAN — khusus baju lukis tangan & kulot premium.
   Katalog, keranjang (size+warna), checkout WhatsApp, panel admin (localStorage).
   Deskripsi produk wajib: bahan, lukisan/motif (baju lukis), cutting, warna, ukuran, size chart, info model, perawatan. */

const KUNCI_PRODUK = "butikDevanProdukV3";
const KUNCI_KERANJANG = "butikDevanKeranjangV3";
const KUNCI_PENGATURAN = "butikDevanPengaturanV3";
const GRATIS_ONGKIR_MIN = 200000;
const ONGKIR = 10000;

const chart = (obj) => Object.entries(obj).map(([ukuran, detail]) => ({ ukuran, detail }));
const PERAWATAN_LUKIS = "Cuci dengan tangan, balik pakaian (lukisan di dalam) saat mencuci, jangan disikat/kucek area lukisan, setrika dari balik kain suhu rendah, keringkan di tempat teduh.";
const PERAWATAN_UMUM = "Cuci terpisah dengan tangan untuk pemakaian pertama, jangan pakai pemutih, peras lembut, setrika suhu sedang.";
const LUKIS_TANGAN = (motif) => `Hand painting dengan cat tekstil khusus, ${motif}. Dilukis satu per satu — bukan sablon/print massal, tiap potong unik.`;

const PRODUK_CONTOH = [
  /* ===== BAJU LUKIS ===== */
  { id:"l1", nama:"Baju Lukis Sakura Cabang Penuh", kategori:"Baju Lukis", harga:285000, hargaCoret:375000, stok:6, emoji:"🌸", badge:"Limited", rating:4.9, terjual:640,
    gambar:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Blouse lukis tangan motif cabang sakura yang feminin dan sopan. Karya pakai yang tidak pasaran — saat dipakai, Anda membawa lukisan kecil di badan Anda.",
    bahan:"Katun prima premium dasar putih — adem, menyerap keringat, permukaan halus cocok untuk lukisan tangan",
    lukis: LUKIS_TANGAN("motif cabang sakura pink lembut dari bahu hingga dada"),
    fit:"Potongan longgar sopan, kerah bulat, lengan panjang dengan manset kancing, ujung bawah melengkung menutup pinggul",
    ukuranTersedia:["S","M","L","XL"], warna:["Putih"],
    sizeChart: chart({ S:"LD 96 cm, PB 68 cm, PL 55 cm", M:"LD 100 cm, PB 70 cm, PL 56 cm", L:"LD 106 cm, PB 70 cm, PL 57 cm", XL:"LD 112 cm, PB 73 cm, PL 57 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai size M",
    perawatan: PERAWATAN_LUKIS },
  { id:"l2", nama:"Tunik Lukis Burung & Ranting", kategori:"Baju Lukis", harga:325000, hargaCoret:425000, stok:5, emoji:"🐦", badge:"Unik", rating:4.9, terjual:480,
    gambar:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Tunik lukis tangan bergambar burung kecil bertengger di ranting — detailnya halus dan menenangkan. Panjang sopan, nyaman untuk harian premium.",
    bahan:"Katun linen premium warna sage — adem, jatuh natural, tekstur serat alami",
    lukis: LUKIS_TANGAN("motif burung dan ranting dengan detail bulu halus"),
    fit:"Cutting tunik longgar, belahan samping, kancing depan aktif (busui friendly), saku samping",
    ukuranTersedia:["S","M","L","XL"], warna:["Sage"],
    sizeChart: chart({ S:"LD 98 cm, PB 95 cm, PL 55 cm", M:"LD 102 cm, PB 97 cm, PL 56 cm", L:"LD 108 cm, PB 97 cm, PL 57 cm", XL:"LD 114 cm, PB 100 cm, PL 57 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai size M",
    perawatan: PERAWATAN_LUKIS },
  { id:"l3", nama:"Blouse Lukis Mega Mendung Kontemporer", kategori:"Baju Lukis", harga:299000, hargaCoret:389000, stok:7, emoji:"🌊", badge:"Best Seller", rating:4.8, terjual:820,
    gambar:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Motif awan mega mendung khas pesisir Cirebon, dilukis ulang secara kontemporer dengan gradasi biru yang teduh. Budaya bertemu gaya harian.",
    bahan:"Rayon twill premium dasar biru muda — sangat adem, jatuh, dan menyerap keringat",
    lukis: LUKIS_TANGAN("motif mega mendung biru bertingkat sentuhan kontemporer"),
    fit:"Cutting regular flowy, kerah V modest, lengan balon manset karet",
    ukuranTersedia:["S","M","L","XL"], warna:["Biru Muda","Putih"],
    sizeChart: chart({ S:"LD 96 cm, PB 68 cm, PL 52 cm", M:"LD 100 cm, PB 70 cm, PL 53 cm", L:"LD 106 cm, PB 70 cm, PL 54 cm", XL:"LD 112 cm, PB 73 cm, PL 54 cm" }),
    infoModel:"Model TB 163 cm / BB 54 kg memakai size M, warna Biru Muda",
    perawatan: PERAWATAN_LUKIS },
  { id:"l4", nama:"Kemeja Lukis Ombak Laut", kategori:"Baju Lukis", harga:279000, hargaCoret:365000, stok:8, emoji:"🌊", badge:"", rating:4.8, terjual:560,
    gambar:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Kemeja lukis tangan ombak laut bergelombang biru-kehijauan di punggung dan dada. Statement piece yang tetap sopan dan rapi untuk kerja semi-formal.",
    bahan:"Katun poplin premium — kokoh, adem, tidak nerawang, permukaan rata ideal untuk lukisan",
    lukis: LUKIS_TANGAN("motif ombak laut bergelombang di dada/punggung"),
    fit:"Cutting kemeja regular, kerah kemeja, kancing batok depan penuh, lengan panjang manset kancing",
    ukuranTersedia:["S","M","L","XL"], warna:["Putih","Sky"],
    sizeChart: chart({ S:"LD 100 cm, PB 72 cm, PL 58 cm", M:"LD 104 cm, PB 74 cm, PL 59 cm", L:"LD 110 cm, PB 74 cm, PL 60 cm", XL:"LD 116 cm, PB 76 cm, PL 60 cm" }),
    infoModel:"Model TB 167 cm / BB 56 kg memakai size M",
    perawatan: PERAWATAN_LUKIS },
  { id:"l5", nama:"Tunik Lukis Daun Monstera", kategori:"Baju Lukis", harga:315000, hargaCoret:410000, stok:6, emoji:"🍃", badge:"Baru", rating:4.9, terjual:310,
    gambar:"https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Daun monstera tropis dilukis besar dan berani di atas tunik flowy — segar, artistik, dan langsung mencuri perhatian tanpa berlebihan.",
    bahan:"Katun rayon premium warna cream — adem, ringan, jatuh flowy",
    lukis: LUKIS_TANGAN("motif daun monstera tropis berukuran besar"),
    fit:"Cutting A-line longgar, lengan 3/4, belahan samping, tali pinggang lepas",
    ukuranTersedia:["S","M","L","XL"], warna:["Cream","Matcha"],
    sizeChart: chart({ S:"LD 100 cm, PB 95 cm, PL 45 cm", M:"LD 104 cm, PB 97 cm, PL 46 cm", L:"LD 110 cm, PB 97 cm, PL 47 cm", XL:"LD 116 cm, PB 100 cm, PL 47 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai size M, warna Cream",
    perawatan: PERAWATAN_LUKIS },
  { id:"l6", nama:"Blouse Lukis Kupu-Kupu Lembut", kategori:"Baju Lukis", harga:265000, hargaCoret:345000, stok:9, emoji:"🦋", badge:"Promo", rating:4.7, terjual:720,
    gambar:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Sekawanan kupu-kupu kecil warna-warni pastel dilukis menyebar manis di blouse yang ringan. Manis tanpa terlihat berlebihan.",
    bahan:"Rayon premium dasar dusty pink — adem, lembut, dan flowy",
    lukis: LUKIS_TANGAN("motif kupu-kupu pastel beragam ukuran"),
    fit:"Cutting regular feminin, kerah bulat dengan aksen renda kecil, lengan pendek puff sopan",
    ukuranTersedia:["S","M","L"], warna:["Dusty Pink"],
    sizeChart: chart({ S:"LD 94 cm, PB 65 cm, PL 28 cm", M:"LD 98 cm, PB 67 cm, PL 29 cm", L:"LD 104 cm, PB 67 cm, PL 30 cm" }),
    infoModel:"Model TB 160 cm / BB 52 kg memakai size S",
    perawatan: PERAWATAN_LUKIS },
  { id:"l7", nama:"Atasan Lukis Abstrak Earth Tone", kategori:"Baju Lukis", harga:295000, hargaCoret:385000, stok:5, emoji:"🎨", badge:"Limited", rating:4.8, terjual:290,
    gambar:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Goresan abstrak earth tone — terracotta, ochre, dan cokelat tanah — untuk Anda yang menyukai seni wearable yang tenang dan berkelas.",
    bahan:"Katun linen premium warna broken white — adem, kokoh lembut, dan ideal sebagai kanvas lukis",
    lukis: LUKIS_TANGAN("motif abstrak earth tone sapuan kuas bebas"),
    fit:"Potongan loose artsy, leher bulat, lengan panjang longgar, ujung bawah asimetris halus",
    ukuranTersedia:["All Size"], warna:["Broken White"],
    sizeChart: chart({ "All Size":"LD 115 cm (potongan longgar), PB 75 cm, PL 55 cm" }),
    infoModel:"Model TB 168 cm / BB 57 kg memakai All Size",
    perawatan: PERAWATAN_LUKIS },
  { id:"l8", nama:"Kemeja Lukis Signature DEVAN (1 Pcs)", kategori:"Baju Lukis", harga:425000, hargaCoret:550000, stok:1, emoji:"⭐", badge:"1 Pcs · Limited", rating:5.0, terjual:120,
    gambar:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Koleksi signature Butik DEVAN: hanya SATU potong untuk motif ini. Begitu terjual, motif tidak akan dilukis ulang persis sama — benar-benar one of a kind.",
    bahan:"Katun prima premium pilihan — permukaan terbaik untuk detail lukisan halus",
    lukis:"Hand painting signature DEVAN — motif eksklusif satu-satunya, ditandatangani pelukis di bagian bawah belakang baju.",
    fit:"Tailored regular rapi, kancing depan penuh, lengan panjang manset, saku dada dengan aksen lukis kecil",
    ukuranTersedia:["M"], warna:["Putih Signature"],
    sizeChart: chart({ M:"LD 102 cm, PB 74 cm, PL 59 cm" }),
    infoModel:"Model TB 167 cm / BB 56 kg memakai size M (satu-satunya potong)",
    perawatan: PERAWATAN_LUKIS + " Simpan digantung agar lukisan tidak terlipat lama." },

  /* ===== KULOT ===== */
  { id:"c1", nama:"Kulot Linen Premium Highwaist", kategori:"Kulot", harga:215000, hargaCoret:285000, stok:18, emoji:"👖", badge:"Best Seller", rating:4.9, terjual:1640,
    gambar:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Kulot linen highwaist dengan kaki lebar yang anggun dan adem — pasangan sempurna untuk baju lukis DEVAN maupun tunik harian.",
    bahan:"Katun linen premium — adem, jatuh natural, tekstur serat alami, tidak mudah lecek",
    fit:"Highwaist dengan kancing & resleting depan, karet belakang, saku samping, palazzo lebar sopan",
    ukuranTersedia:["S","M","L","XL"], warna:["Beige","Hitam","Army","Terracotta"],
    sizeChart: chart({ S:"LP 68 cm, Panjang 100 cm", M:"LP 72 cm, Panjang 102 cm", L:"LP 78 cm, Panjang 102 cm", XL:"LP 84 cm, Panjang 104 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai size M, warna Beige",
    perawatan: PERAWATAN_UMUM },
  { id:"c2", nama:"Kulot Scuba Palazzo Basic", kategori:"Kulot", harga:185000, hargaCoret:245000, stok:24, emoji:"🩳", badge:"", rating:4.7, terjual:980,
    gambar:"https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Kulot scuba basic warna netral yang jatuh rapi dan tidak gerah. Staple andalan untuk mix & match dengan semua koleksi baju lukis kami.",
    bahan:"Scuba crepe premium — jatuh tegak, elastis ringan, tidak nerawang, tidak mudah kusut",
    fit:"Pinggang full karet dengan tali hias depan, kaki palazzo lebar, saku samping",
    ukuranTersedia:["S","M","L","XL"], warna:["Hitam","Abu","Navy","Cream"],
    sizeChart: chart({ S:"LP 60–82 cm (karet), Panjang 98 cm", M:"LP 62–88 cm, Panjang 100 cm", L:"LP 64–94 cm, Panjang 100 cm", XL:"LP 66–100 cm, Panjang 102 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai size M, warna Hitam",
    perawatan: PERAWATAN_UMUM },
  { id:"c3", nama:"Kulot Katun Twill Wide Leg", kategori:"Kulot", harga:205000, hargaCoret:270000, stok:15, emoji:"🌿", badge:"Baru", rating:4.8, terjual:540,
    gambar:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Kulot katun twill wide-leg bertekstur tegas namun tetap flowy, dengan jahitan butik yang rapi. Pilihan smart-casual untuk kerja dan jalan.",
    bahan:"Katun twill premium — kokoh, adem, jatuh tegak, dan awet dicuci",
    fit:"Highwaist, resleting & kancing depan, ban pinggang flat, kaki wide-leg lurus, saku samping",
    ukuranTersedia:["S","M","L","XL"], warna:["Khaki","Hitam","Denim Blue"],
    sizeChart: chart({ S:"LP 68 cm, Panjang 101 cm", M:"LP 72 cm, Panjang 103 cm", L:"LP 78 cm, Panjang 103 cm", XL:"LP 84 cm, Panjang 105 cm" }),
    infoModel:"Model TB 166 cm / BB 56 kg memakai size M, warna Khaki",
    perawatan: PERAWATAN_UMUM },
  { id:"c4", nama:"Kulot Plisket Premium Wide Leg", kategori:"Kulot", harga:195000, hargaCoret:260000, stok:14, emoji:"✨", badge:"Promo", rating:4.8, terjual:760,
    gambar:"https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=70",
    deskripsi:"Kulot plisket wide-leg dengan lipatan permanen yang flowy dan elegan. Bergerak anggun — favorit untuk acara dan foto OOTD.",
    bahan:"Hyget premium plisket permanen matte — jatuh, tidak mudah kusut, kilau matte elegan",
    fit:"Pinggang full karet melar, kaki wide-leg plisket penuh, panjang semata kaki",
    ukuranTersedia:["All Size"], warna:["Milo","Hitam","Sage","Maroon"],
    sizeChart: chart({ "All Size":"LP 62–108 cm (karet melar), Panjang 98 cm" }),
    infoModel:"Model TB 165 cm / BB 55 kg memakai All Size, warna Milo",
    perawatan:"Jangan setrika langsung di lipatan plisket. Cuci dengan tangan dan jemur digantung." },
];

let produk = muat(KUNCI_PRODUK, PRODUK_CONTOH);
let keranjang = muat(KUNCI_KERANJANG, []); // [{id, jumlah, ukuran, warna}]
const PENGATURAN_AWAL = {
  namaToko: "Butik DEVAN",
  waPenjual: "6281234567890",
  lokasi: "Gresik, Jawa Timur",
  jamOperasional: "Senin–Sabtu, 08.00–20.00 WIB",
  instagram: "@butik.devan",
  tiktok: "@butik.devan",
  tentangIntro: `Butik online yang **khusus menjual hand-painted clothing dan premium culottes**. Kami ingin Anda yakin berbelanja tanpa harus mencoba/memegang bajunya secara langsung — karena itu konsep, keaslian foto, jadwal, dan kebijakan kami tuliskan secara transparan di bawah ini.`,
  tentangKonsep: `Spesialisasi kami hanya dua, dan keduanya kami kerjakan dengan serius:
- **Baju lukis tangan** — atasan, tunik, kemeja, dan dress dengan motif yang **dilukis tangan satu per satu** memakai cat tekstil khusus. Bukan hasil print atau sablon massal, sehingga setiap baju adalah karya unik yang tidak persis sama dengan potong lainnya.
- **Kulot premium** — celana kulot wide-leg berpinggang tinggi dengan bahan jatuh yang nyaman, potongan rapi, dan jahitan kualitas butik. Didesain untuk menemani baju lukis maupun atasan harian Anda.
- **Produksi terbatas per motif** — begitu satu motif selesai dilukis dalam jumlah kecil, motif itu tidak kami reproduksi massal. Desain tetap eksklusif dan tidak pasaran.`,
  tentangReal: `Foto di katalog adalah **foto asli (real picture) milik Butik DEVAN sendiri**. Khusus baju lukis, foto menampilkan **potong yang sama dengan yang akan Anda terima** — goresan lukisannya persis seperti di foto.

Jika sebuah motif dilukis ulang untuk stok berikutnya, perbedaan goresan halus antar-potong adalah **ciri khas lukisan tangan (handmade)**, bukan cacat.

Pada tiap produk juga kami cantumkan bahan, teknik & motif lukisan (untuk baju lukis), pilihan warna, size chart (cm), info model, dan cara perawatan lukisan agar Anda bisa membayangkan hasil akhirnya.`,
  tentangJadwal: `- **Cut-off pengiriman hari yang sama:** pembayaran terkonfirmasi sebelum **pukul 15.00 WIB**.
- **Jadwal pengiriman rutin:** **Senin–Sabtu** (tidak ada pengiriman di hari Minggu/hari libur nasional — pesanan di hari tersebut dikirim pada hari kerja berikutnya).
- Baju lukis tertentu dibuat setelah dipesan (pre-order lukis) akan kami infokan estimasi selesainya lewat chat sebelum pembayaran.`,
  tentangRetur: `## Penukaran size
- Berlaku maks. **3 hari** setelah paket diterima, selama size yang ditukar tersedia.
- Label masih terpasang, baju belum dicuci/dipakai berpergian, tidak ada noda/parfum, dan lukisan tidak tergesek keras.
- **Khusus baju lukis:** karena tiap potong unik, penukaran hanya bila tersedia potong lukis lain dengan motif setara; bila tidak ada, kami tawari pengembalian dana.
- Pengajuan penukaran dilakukan lewat chat admin dengan menyertakan nomor pesanan.
## Pengembalian barang cacat / salah kirim
- Wajib menyertakan **video unboxing tanpa jeda** (dari paket masih tersegel sampai produk terlihat) dan foto label resi.
- Klaim cacat disampaikan maks. **1×24 jam** setelah paket diterima.
- Barang cacat/salah kirim dari kami diganti baru atau dana dikembalikan sesuai ketentuan; ongkir retur kesalahan kami ditanggung butik.
- Perbedaan goresan lukisan antar-potong adalah karakter handmade, bukan cacat (lihat 1.2).`,
};
let pengaturan = { ...PENGATURAN_AWAL, ...muat(KUNCI_PENGATURAN, {}) };
let kategoriAktif = "Semua";
let kataKunci = "";
let urutan = "terlaris";
let promoSaja = false;
let produkDetail = null;

const $ = (s) => document.querySelector(s);
const rp = (n) => new Intl.NumberFormat("id-ID", { style:"currency", currency:"IDR", maximumFractionDigits:0 }).format(Number(n) || 0);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const diskonPersen = (p) => p.hargaCoret > p.harga ? Math.round((1 - p.harga / p.hargaCoret) * 100) : 0;
const bintang = (r) => "★".repeat(Math.round(r || 0)) + "☆".repeat(5 - Math.round(r || 0));
const keArray = (v) => Array.isArray(v) ? v.filter(Boolean) : String(v || "").split(",").map((s) => s.trim()).filter(Boolean);
const usernameBersih = (v) => String(v || "").trim().replace(/^@/, "");
const inlineTebal = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
function teksKeHtml(teks){
  let html = "", list = false;
  const tutup = () => { if (list) { html += "</ul>"; list = false; } };
  for (const raw of String(teks || "").split("\n")) {
    const line = raw.trim();
    if (!line) { tutup(); continue; }
    if (line.startsWith("- ")) { if (!list) { html += "<ul>"; list = true; } html += `<li>${inlineTebal(line.slice(2))}</li>`; continue; }
    tutup();
    html += line.startsWith("## ") ? `<h4>${inlineTebal(line.slice(3))}</h4>` : `<p>${inlineTebal(line)}</p>`;
  }
  tutup();
  return html;
}

function muat(kunci, cadangan){
  try { const v = JSON.parse(localStorage.getItem(kunci)); return v ?? structuredClone(cadangan); }
  catch { return structuredClone(cadangan); }
}
function simpan(kunci, nilai){ try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch {} }

/* ---------- Sinkron data: backend server.mjs, atau GitHub Pages (products.json/settings.json) ---------- */
const MODE_API = location.protocol.startsWith("http");
let modeOnline = false;
let modePublik = false; // data dimuat dari repo GitHub Pages (products.json/settings.json)
let sesiAdminAktif = false; // true hanya di browser yang sedang login penjual (pratinjau dashboard)
const KUNCI_TOKEN_GH = "butikDevanTokenGitHub";
const tokenGh = () => { try { return localStorage.getItem(KUNCI_TOKEN_GH) || ""; } catch { return ""; } };
async function apiJson(path, opts = {}){
  const r = await fetch(path, { credentials: "same-origin", headers: { "Content-Type": "application/json" }, ...opts });
  if (!r.ok) throw new Error("API " + r.status);
  return r.json();
}
async function sinkronDariServer(){
  if (!MODE_API) return false;
  try {
    const [daftarProduk, serverPengaturan] = await Promise.all([apiJson("/api/produk"), apiJson("/api/pengaturan")]);
    if (Array.isArray(daftarProduk) && daftarProduk.length) { produk = daftarProduk; simpan(KUNCI_PRODUK, produk); }
    pengaturan = { ...PENGATURAN_AWAL, ...serverPengaturan };
    simpan(KUNCI_PENGATURAN, pengaturan);
    modeOnline = true;
    return true;
  } catch {
    modeOnline = false;
    try {
      const [rProduk, rSettings] = await Promise.all([
        fetch("products.json", { cache: "no-cache" }),
        fetch("settings.json", { cache: "no-cache" }),
      ]);
      if (!rProduk.ok || !rSettings.ok) return false;
      const daftarProduk = await rProduk.json(), serverPengaturan = await rSettings.json();
      if (Array.isArray(daftarProduk) && daftarProduk.length) { produk = daftarProduk; simpan(KUNCI_PRODUK, produk); }
      pengaturan = { ...PENGATURAN_AWAL, ...serverPengaturan };
      simpan(KUNCI_PENGATURAN, pengaturan);
      modePublik = true;
      return true;
    } catch { return false; }
  }
}

/* ---------- GitHub Contents API: dashboard HP menyimpan products.json/settings.json langsung ke repo ---------- */
function ghEncode(text){
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function ghDecode(b64){
  const bin = atob(String(b64).replace(/\n/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
async function ghRequest(pathContents, opts = {}){
  const r = await fetch(`https://api.github.com/repos/paralegalvirtual/butik-devan/contents/${pathContents}`, {
    credentials: "omit",
    headers: { "Accept": "application/vnd.github+json", "Authorization": `Bearer ${tokenGh()}`, "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" },
    ...opts,
  });
  if (!r.ok) throw new Error("GitHub " + r.status);
  return r.json();
}
async function ghBacaJson(namaFile){
  const isi = await ghRequest(`${namaFile}?ref=main`);
  return { data: JSON.parse(ghDecode(isi.content)), sha: isi.sha };
}
async function ghTulisJson(namaFile, dataObj, pesan){
  let sha;
  try { sha = (await ghBacaJson(namaFile)).sha; } catch {}
  const hasil = await ghRequest(namaFile, {
    method: "PUT",
    body: JSON.stringify({ message: pesan, branch: "main", sha, content: ghEncode(JSON.stringify(dataObj, null, 2) + "\n") }),
  });
  return hasil.content?.sha || sha;
}
async function simpanKeGitHub(namaFile, dataObj, pesan){
  if (!tokenGh()) return false;
  try { await ghTulisJson(namaFile, dataObj, pesan); return true; }
  catch { return false; }
}
async function cekSesiPenjual(){
  if (!MODE_API) return;
  try {
    const s = await apiJson("/api/auth/session");
    if (s.admin) {
      sesiAdminAktif = true;
      renderProduk(); // pratinjau read-only: tombol beli dirender nonaktif untuk sesi penjual
    }
  } catch {}
}

let timerToast;
function toast(pesan){
  const el = $("#toast");
  el.textContent = pesan; el.hidden = false;
  clearTimeout(timerToast);
  timerToast = setTimeout(() => { el.hidden = true; }, 2600);
}

/* ---------- Pengaturan / profil toko (1.3 & 1.4) ---------- */
function terapkanPengaturan(){
  document.title = pengaturan.namaToko;
  for (const id of ["namaTokoHeader","namaTokoFooter","namaTokoCopy","profilNama","namaTokoShop"]) {
    const el = document.getElementById(id); if (el) el.textContent = pengaturan.namaToko;
  }
  const ig = usernameBersih(pengaturan.instagram), tk = usernameBersih(pengaturan.tiktok);
  const setTeks = (id, teks) => { const el = document.getElementById(id); if (el) el.textContent = teks; };
  setTeks("profilLokasi", pengaturan.lokasi || "-");
  setTeks("shopLokasi", pengaturan.lokasi || "-");
  setTeks("footerLokasi", pengaturan.lokasi || "-");
  setTeks("profilJam", pengaturan.jamOperasional || "-");
  setTeks("footerJam", pengaturan.jamOperasional || "-");
  const elIg = $("#profilInstagram"); if (elIg) { elIg.textContent = ig ? "@" + ig : "-"; elIg.href = ig ? `https://www.instagram.com/${ig}` : "#"; }
  const elTk = $("#profilTiktok"); if (elTk) { elTk.textContent = tk ? "@" + tk : "-"; elTk.href = tk ? `https://www.tiktok.com/@${tk}` : "#"; }
  const elIgBawah = $("#footerInstagram"); if (elIgBawah) { elIgBawah.textContent = ig ? "@" + ig : "-"; elIgBawah.href = ig ? `https://www.instagram.com/${ig}` : "#"; }
  const elTkBawah = $("#footerTiktok"); if (elTkBawah) { elTkBawah.textContent = tk ? "@" + tk : "-"; elTkBawah.href = tk ? `https://www.tiktok.com/@${tk}` : "#"; }
  const renderTeks = (id, teks) => {
    const el = document.getElementById(id); if (!el || !teks) return;
    el.innerHTML = el.tagName === "P" ? inlineTebal(teks) : teksKeHtml(teks);
  };
  renderTeks("tentangIntro", pengaturan.tentangIntro);
  renderTeks("tentangKonsep", pengaturan.tentangKonsep);
  renderTeks("tentangReal", pengaturan.tentangReal);
  renderTeks("tentangJadwal", pengaturan.tentangJadwal);
  renderTeks("tentangRetur", pengaturan.tentangRetur);
  const isi = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ""; };
  isi("setNamaToko", pengaturan.namaToko); isi("setWaPenjual", pengaturan.waPenjual);
  isi("setLokasi", pengaturan.lokasi); isi("setJam", pengaturan.jamOperasional);
  isi("setInstagram", pengaturan.instagram); isi("setTiktok", pengaturan.tiktok);
  isi("setTentangIntro", pengaturan.tentangIntro); isi("setTentangKonsep", pengaturan.tentangKonsep);
  isi("setTentangReal", pengaturan.tentangReal); isi("setTentangJadwal", pengaturan.tentangJadwal);
  isi("setTentangRetur", pengaturan.tentangRetur);
  isi("setTokenGitHub", tokenGh());
}
const nomorWaPenjual = () => String(pengaturan.waPenjual || "").replace(/\D/g, "");
function bukaWa(pesan){ window.open(`https://wa.me/${nomorWaPenjual()}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener"); }

/* ---------- Katalog ---------- */
function daftarKategori(){ return ["Semua", ...new Set(produk.map((p) => p.kategori).filter(Boolean))]; }
function renderChips(){
  $("#chipsKategori").innerHTML = daftarKategori().map((k) =>
    `<button type="button" role="tab" class="chip${k === kategoriAktif && !promoSaja ? " active" : ""}" data-kat="${esc(k)}">${esc(k)}</button>`
  ).join("") + `<button type="button" class="chip${promoSaja ? " active" : ""}" data-kat="__promo">🔥 Promo</button>`;
}
function produkTampil(){
  let hasil = produk.filter((p) =>
    (kategoriAktif === "Semua" || p.kategori === kategoriAktif) &&
    (!promoSaja || diskonPersen(p) > 0) &&
    (p.nama + " " + p.kategori + " " + (p.deskripsi || "") + " " + (p.lukis || "") + " " + keArray(p.warna).join(" ") + " " + (p.bahan || "")).toLowerCase().includes(kataKunci.toLowerCase())
  );
  const urut = {
    terlaris: (a,b) => (b.terjual||0) - (a.terjual||0),
    termurah: (a,b) => a.harga - b.harga,
    termahal: (a,b) => b.harga - a.harga,
    rating:   (a,b) => (b.rating||0) - (a.rating||0),
    nama:     (a,b) => a.nama.localeCompare(b.nama, "id"),
  };
  return hasil.sort(urut[urutan] || urut.terlaris);
}
function kelasBadge(b){
  const s = String(b || "").toLowerCase();
  return s.includes("baru") ? "baru" : s.includes("best") ? "best" : "";
}
function renderProduk(){
  renderChips();
  const jl = document.getElementById("jumlahBajuLukis"), jk = document.getElementById("jumlahKulot");
  if (jl) jl.textContent = produk.filter((p) => p.kategori === "Baju Lukis").length + " koleksi";
  if (jk) jk.textContent = produk.filter((p) => p.kategori === "Kulot").length + " koleksi";
  const elShopJumlah = document.getElementById("shopJumlah");
  if (elShopJumlah) elShopJumlah.textContent = produk.length;
  const elShopRating = document.getElementById("shopRating");
  if (elShopRating) elShopRating.textContent = produk.length ? (produk.reduce((s, p) => s + (Number(p.rating) || 0), 0) / produk.length).toFixed(1).replace(".", ",") : "-";
  const tampil = produkTampil();
  $("#infoHasil").textContent = tampil.length
    ? `Menampilkan ${tampil.length} dari ${produk.length} koleksi (baju lukis & kulot)${kataKunci ? ` untuk "${kataKunci}"` : ""}${promoSaja ? " (promo)" : ""} — klik produk untuk detail lukisan & size chart`
    : "";
  $("#kosong").hidden = tampil.length > 0;
  $("#gridProduk").innerHTML = tampil.map((p) => {
    const d = diskonPersen(p);
    const habis = Number(p.stok) <= 0;
    const ukuran = keArray(p.ukuranTersedia), warna = keArray(p.warna);
    const stokBaris = habis
      ? `<p class="stok-habis">Stok habis</p>`
      : Number(p.stok) === 1
        ? `<p class="stok-menipis">🔴 Tinggal 1 pcs — unik, tidak ada lagi!</p>`
        : Number(p.stok) <= 3
          ? `<p class="stok-menipis">⚠️ Sisa ${p.stok} — buruan habis!</p>`
          : `<p class="card-meta">Stok: ${p.stok}</p>`;
    return `<article class="card">
      <div class="card-media" data-detail="${esc(p.id)}" title="Lihat detail">
        ${p.badge ? `<span class="card-badge ${kelasBadge(p.badge)}">${esc(p.badge)}</span>` : ""}
        ${d ? `<span class="card-disc">-${d}%</span>` : ""}
        <span aria-hidden="true">${esc(p.emoji || "🎨")}</span>
        ${p.gambar ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)} — real picture Butik DEVAN" loading="lazy" onerror="this.remove()" />` : ""}
      </div>
      <div class="card-body">
        <p class="card-kat">${esc(p.kategori)}${p.lukis ? " · Lukis Tangan 🎨" : ""}</p>
        <h3 data-detail="${esc(p.id)}">${esc(p.nama)}</h3>
        <p class="card-desc">${esc(p.deskripsi || "")}</p>
        <p class="rating">${bintang(p.rating)} ${Number(p.rating || 0).toFixed(1)} <span class="muted">· terjual ${Number(p.terjual||0).toLocaleString("id-ID")}</span></p>
        <p class="card-lokasi">📍 ${esc(String(pengaturan.lokasi || "").split(",")[0] || "-")}</p>
        ${ukuran.length || warna.length ? `<p class="ukuran-line">📏 ${ukuran.length ? "Size " + esc(ukuran.join(", ")) : ""}${ukuran.length && warna.length ? " · " : ""}${warna.length ? esc(warna.length + " warna") : ""}</p>` : ""}
        <p class="price"><strong>${rp(p.harga)}</strong>${p.hargaCoret > p.harga ? `<s>${rp(p.hargaCoret)}</s>` : ""}</p>
        ${stokBaris}
        <div class="card-actions">
          <button class="btn btn-cart" data-detail="${esc(p.id)}" type="button">Detail &amp; Size</button>
          <button class="btn btn-add" data-tambah="${esc(p.id)}" type="button" ${habis || sesiAdminAktif ? "disabled" : ""}${sesiAdminAktif ? ' title="Mode pratinjau penjual (read-only) — tombol beli nonaktif"' : ""}>+ Keranjang</button>
        </div>
      </div>
    </article>`;
  }).join("");
  renderFlash();
}

/* ---------- Flash Sale ala marketplace ---------- */
function persenTerjual(p){
  const total = (p.terjual || 0) + (Number(p.stok) || 0) * 20;
  return total ? Math.min(95, Math.round(((p.terjual || 0) / total) * 100)) : 0;
}
function renderFlash(){
  const row = $("#flashRow"); if (!row) return;
  const promo = produk.filter((p) => diskonPersen(p) > 0)
    .sort((a,b) => diskonPersen(b) - diskonPersen(a) || (b.terjual||0) - (a.terjual||0)).slice(0, 8);
  const section = $("#flashSale"); if (section) section.hidden = promo.length === 0;
  row.innerHTML = promo.map((p) => { const d = diskonPersen(p); return `<article class="flash-card" data-detail="${esc(p.id)}">
      <div class="flash-media"><span class="flash-disc">-${d}%<small>OFF</small></span><span aria-hidden="true">${esc(p.emoji || "🎨")}</span>${p.gambar ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)}" loading="lazy" onerror="this.remove()" />` : ""}</div>
      <div class="flash-body">
        <p class="flash-nama">${esc(p.nama)}</p>
        <p class="flash-harga">${rp(p.harga)}${p.hargaCoret > p.harga ? `<s>${rp(p.hargaCoret)}</s>` : ""}</p>
        <div class="flash-bar"><span class="flash-bar-fill" style="width:${persenTerjual(p)}%"></span><span>Terjual ${(p.terjual||0).toLocaleString("id-ID")}</span></div>
      </div>
    </article>`; }).join("");
}
function mulaiHitungMundur(){
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const now = new Date(); const end = new Date(now); end.setHours(23, 59, 59, 999);
    const s = Math.max(0, Math.floor((end - now) / 1000));
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set("cdJam", pad(Math.floor(s / 3600))); set("cdMenit", pad(Math.floor((s % 3600) / 60))); set("cdDetik", pad(s % 60));
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Keranjang (size + warna) ---------- */
const produkById = (id) => produk.find((p) => p.id === id);
const jumlahItem = () => keranjang.reduce((s, i) => s + i.jumlah, 0);
function hitungTotal(){
  const subtotal = keranjang.reduce((s, i) => { const p = produkById(i.id); return p ? s + p.harga * i.jumlah : s; }, 0);
  const ongkir = subtotal === 0 || subtotal >= GRATIS_ONGKIR_MIN ? 0 : ONGKIR;
  return { subtotal, ongkir, total: subtotal + ongkir };
}
function tambahKeKeranjang(id, jumlah = 1, ukuran = "", warna = ""){
  const p = produkById(id);
  if (!p) return;
  if (sesiAdminAktif) { toast("Mode pratinjau penjual (read-only) — gunakan browser tanpa login untuk tes checkout."); return; }
  if (Number(p.stok) <= 0) { toast("Maaf, stok koleksi ini habis."); return; }
  ukuran = ukuran || keArray(p.ukuranTersedia)[0] || "";
  warna = warna || keArray(p.warna)[0] || "";
  const item = keranjang.find((i) => i.id === id && (i.ukuran||"") === ukuran && (i.warna||"") === warna);
  if (item) item.jumlah += jumlah;
  else keranjang.push({ id, jumlah, ukuran, warna });
  const akhir = keranjang.find((i) => i.id === id && (i.ukuran||"") === ukuran && (i.warna||"") === warna);
  if (akhir) akhir.jumlah = Math.min(akhir.jumlah, Number(p.stok) || 999);
  simpan(KUNCI_KERANJANG, keranjang);
  renderKeranjang();
  toast(`✅ ${p.nama} (${ukuran}${warna ? " · " + warna : ""}) ditambahkan ke keranjang`);
}
const labelItem = (i) => { const b = [i.ukuran && "Size " + i.ukuran, i.warna].filter(Boolean); return b.length ? ` (${b.join(" · ")})` : ""; };
function renderKeranjang(){
  $("#badgeKeranjang").textContent = jumlahItem();
  document.querySelectorAll(".badge-mob").forEach((el) => { el.textContent = jumlahItem(); el.hidden = jumlahItem() === 0; });
  $("#judulJumlahItem").textContent = jumlahItem() ? `(${jumlahItem()} item)` : "";
  const wadah = $("#isiKeranjang");
  if (!keranjang.length) {
    wadah.innerHTML = `<div class="cart-empty"><div class="big">🛒</div><p>Keranjang masih kosong.<br/>Yuk, pilih baju lukis / kulot favoritmu!</p></div>`;
  } else {
    wadah.innerHTML = keranjang.map((i, idx) => {
      const p = produkById(i.id); if (!p) return "";
      return `<div class="cart-item">
        <div class="cart-thumb"><span aria-hidden="true">${esc(p.emoji || "🎨")}</span>${p.gambar ? `<img src="${esc(p.gambar)}" alt="" onerror="this.remove()" />` : ""}</div>
        <div>
          <h4>${esc(p.nama)}</h4>
          <p class="muted">${rp(p.harga)}${labelItem(i) ? "<br/>" + esc(labelItem(i).trim()) : ""}</p>
          <div class="stepper">
            <button type="button" data-kurang="${idx}" aria-label="Kurangi">−</button>
            <input value="${i.jumlah}" data-jumlah="${idx}" inputmode="numeric" aria-label="Jumlah" />
            <button type="button" data-tambah-qty="${idx}" aria-label="Tambah">+</button>
          </div>
        </div>
        <div class="cart-right">
          <strong>${rp(p.harga * i.jumlah)}</strong><br/>
          <button class="hapus" type="button" data-hapus="${idx}">Hapus</button>
        </div>
      </div>`;
    }).join("");
  }
  const { subtotal, ongkir, total } = hitungTotal();
  $("#subtotal").textContent = rp(subtotal);
  $("#ongkir").textContent = subtotal === 0 ? "—" : ongkir === 0 ? "GRATIS 🎉" : rp(ongkir);
  $("#totalBelanja").textContent = rp(total);
  $("#hintOngkir").textContent = subtotal > 0 && subtotal < GRATIS_ONGKIR_MIN
    ? `Belanja ${rp(GRATIS_ONGKIR_MIN - subtotal)} lagi untuk gratis ongkir.`
    : subtotal >= GRATIS_ONGKIR_MIN ? "🎉 Kamu dapat gratis ongkir!" : "";
  $("#btnCheckout").disabled = keranjang.length === 0 || sesiAdminAktif;
}
function bukaKeranjang(){ $("#drawerKeranjang").classList.add("open"); $("#drawerKeranjang").setAttribute("aria-hidden","false"); $("#overlay").hidden = false; }
function tutupKeranjang(){ $("#drawerKeranjang").classList.remove("open"); $("#drawerKeranjang").setAttribute("aria-hidden","true"); $("#overlay").hidden = true; }

/* ---------- Modal & Deskripsi Produk ---------- */
function bukaModal(id){ document.getElementById(id).hidden = false; document.body.style.overflow = "hidden"; }
function tutupModal(id){ document.getElementById(id).hidden = true; document.body.style.overflow = ""; }

function htmlTeknis(p){
  const baris = [];
  const barisDl = (label, nilai) => { if (nilai) baris.push(`<dt>${label}</dt><dd>${esc(nilai)}</dd>`); };
  barisDl("Bahan", p.bahan);
  barisDl("Lukisan tangan", p.lukis);
  barisDl("Cutting / Fit", p.fit);
  barisDl("Warna tersedia", keArray(p.warna).join(", "));
  barisDl("Ukuran tersedia", keArray(p.ukuranTersedia).join(", "));
  barisDl("Info model", p.infoModel);
  barisDl("Perawatan", p.perawatan);
  const chartRows = (p.sizeChart || []).map((c) =>
    `<tr><td><strong>${esc(c.ukuran)}</strong></td><td>${esc(c.detail)}</td></tr>`).join("");
  return `<h4>${p.lukis ? "🎨" : "🧵"} Detail Produk — bahan, ${p.lukis ? "lukisan, " : ""}ukuran &amp; perawatan</h4>
    ${baris.length ? `<dl>${baris.join("")}</dl>` : `<p class="muted">Detail teknis belum diisi penjual.</p>`}
    ${chartRows ? `<table aria-label="Size chart"><thead><tr><th>Ukuran</th><th>Detail ukuran (cm) — LD=Lingkar Dada, PB=Panjang Baju, PL=Panjang Lengan, LP=Lingkar Pinggang</th></tr></thead><tbody>${chartRows}</tbody></table>
      <p class="hint">📏 Cara mengukur: LD diukur melingkar di bawah ketiak; LP diukur di pinggang alami. Jika di antara dua size, pilih size lebih besar atau chat admin untuk saran.</p>` : ""}`;
}
function isiPilihanUkuranWarna(p){
  const selU = $("#detailUkuran"), selW = $("#detailWarna");
  const ukuran = keArray(p.ukuranTersedia), warna = keArray(p.warna);
  selU.innerHTML = (ukuran.length ? ukuran : ["All Size"]).map((u) => `<option value="${esc(u)}">${esc(u)}</option>`).join("");
  selW.innerHTML = (warna.length ? warna : ["Sesuai foto"]).map((u) => `<option value="${esc(u)}">${esc(u)}</option>`).join("");
  selU.disabled = ukuran.length <= 1; selW.disabled = warna.length <= 1;
  selU.closest(".pilih-size").style.display = ukuran.length ? "" : "none";
  selW.closest(".pilih-size").style.display = warna.length ? "" : "none";
}
function bukaDetail(id){
  const p = produkById(id); if (!p) return;
  produkDetail = p;
  $("#detailMedia").innerHTML = `<span aria-hidden="true">${esc(p.emoji || "🎨")}</span>${p.gambar ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)} — real picture Butik DEVAN" onerror="this.remove()" />` : ""}`;
  $("#detailKategori").textContent = p.kategori + (p.lukis ? " · Lukis Tangan 🎨" : "") + (p.badge ? ` · ${p.badge}` : "");
  $("#detailNama").textContent = p.nama;
  $("#detailRating").innerHTML = `${bintang(p.rating)} ${Number(p.rating||0).toFixed(1)} <span class="muted">· terjual ${Number(p.terjual||0).toLocaleString("id-ID")}</span>`;
  $("#detailHarga").innerHTML = `<strong>${rp(p.harga)}</strong>${p.hargaCoret > p.harga ? ` <s>${rp(p.hargaCoret)}</s> <span class="card-disc" style="position:static">-${diskonPersen(p)}%</span>` : ""}`;
  $("#detailDeskripsi").textContent = p.deskripsi || "";
  $("#detailTeknis").innerHTML = htmlTeknis(p);
  isiPilihanUkuranWarna(p);
  $("#detailStok").textContent = Number(p.stok) > 0 ? `Stok: ${p.stok}` : "Stok habis";
  $("#detailJumlah").value = 1;
  $("#detailKeranjang").disabled = Number(p.stok) <= 0 || sesiAdminAktif;
  $("#detailBeliLangsung").disabled = Number(p.stok) <= 0 || sesiAdminAktif;
  const judulModePenjual = sesiAdminAktif ? "Mode pratinjau penjual (read-only) — tombol beli nonaktif" : "";
  $("#detailKeranjang").title = judulModePenjual;
  $("#detailBeliLangsung").title = judulModePenjual;
  bukaModal("modalDetail");
}

/* ---------- Checkout ---------- */
function renderRingkasanOrder(){
  const { subtotal, ongkir, total } = hitungTotal();
  $("#ringkasanOrder").innerHTML =
    keranjang.map((i) => { const p = produkById(i.id); return p ? `<div class="row"><span>${esc(p.nama)}${esc(labelItem(i))} × ${i.jumlah}</span><strong>${rp(p.harga * i.jumlah)}</strong></div>` : ""; }).join("") +
    `<div class="row"><span>Subtotal</span><span>${rp(subtotal)}</span></div>
     <div class="row"><span>Ongkir</span><span>${ongkir === 0 ? "GRATIS" : rp(ongkir)}</span></div>
     <div class="row total"><span>Total bayar</span><strong>${rp(total)}</strong></div>`;
}
async function prosesCheckout(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const { subtotal, ongkir, total } = hitungTotal();
  const nomorOrder = "BD-" + Date.now().toString().slice(-8);
  const baris = keranjang.map((i) => { const p = produkById(i.id); return p ? `• ${p.nama}${labelItem(i)} x${i.jumlah} = ${rp(p.harga * i.jumlah)}` : ""; }).filter(Boolean).join("\n");
  const pesan =
`Halo ${pengaturan.namaToko}, saya mau pesan:

${baris}
Subtotal: ${rp(subtotal)}
Ongkir: ${ongkir === 0 ? "GRATIS" : rp(ongkir)}
Total: ${rp(total)}

Nama: ${f.get("nama")}
No. WhatsApp: ${f.get("wa")}
Alamat: ${f.get("alamat")}
Pembayaran: ${f.get("bayar")}
Catatan: ${f.get("catatan") || "-"}
No. Pesanan: ${nomorOrder}

Mohon info stok & total fix-nya ya, Kak. Terima kasih.`;
  let tersinkron = false;
  if (modeOnline) {
    try {
      const hasil = await apiJson("/api/pesanan", { method: "POST", body: JSON.stringify({ items: keranjang.map((i) => ({ id: i.id, jumlah: i.jumlah, ukuran: i.ukuran || "", warna: i.warna || "" })) }) });
      if (Array.isArray(hasil.produk)) { produk = hasil.produk; tersinkron = true; }
    } catch {}
  }
  if (!tersinkron) { for (const i of keranjang) { const p = produkById(i.id); if (p) p.stok = Math.max(0, Number(p.stok) - i.jumlah); } }
  simpan(KUNCI_PRODUK, produk);
  keranjang = []; simpan(KUNCI_KERANJANG, keranjang);
  renderProduk(); renderKeranjang(); renderAdmin();
  tutupModal("modalCheckout"); tutupKeranjang();
  $("#nomorOrder").textContent = nomorOrder;
  bukaModal("modalSukses");
  e.target.reset();
  bukaWa(pesan);
}

/* ---------- Admin ---------- */
const chartKeTeks = (c) => (c || []).map((x) => `${x.ukuran}: ${x.detail}`).join("\n");
function teksKeChart(teks){
  return String(teks || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const i = l.indexOf(":");
    return i > -1 ? { ukuran: l.slice(0, i).trim(), detail: l.slice(i + 1).trim() } : { ukuran: l, detail: "" };
  }).filter((x) => x.ukuran);
}
function renderAdmin(){
  const elDaftar = $("#daftarAdmin"); if (!elDaftar) return;
  elDaftar.innerHTML = produk.length ? produk.map((p) => `
    <div class="admin-item">
      <div class="admin-thumb">${esc(p.emoji || "🎨")}${p.gambar ? `<img src="${esc(p.gambar)}" alt="" onerror="this.remove()" />` : ""}</div>
      <div class="grow"><strong>${esc(p.nama)}</strong><br/><span class="muted">${esc(p.kategori)}${p.lukis ? " · lukis tangan 🎨" : ""} · ${rp(p.harga)} · stok ${p.stok} · ${esc(keArray(p.ukuranTersedia).join(", ") || "-")}</span></div>
      <button class="btn btn-ghost btn-sm" type="button" data-edit="${esc(p.id)}">Edit</button>
      <button class="btn btn-danger btn-sm" type="button" data-hapus-produk="${esc(p.id)}">Hapus</button>
    </div>`).join("")
    : `<p class="muted">Belum ada koleksi. Tambah baju lukis / kulot pertama lewat form di atas.</p>`;
}
function isiFormProduk(p){
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ""; };
  set("produkId", p?.id); set("pNama", p?.nama);
  set("pKategori", p?.kategori || "Baju Lukis");
  set("pHarga", p?.harga); set("pHargaCoret", p?.hargaCoret || "");
  set("pStok", p?.stok ?? 10); set("pEmoji", p?.emoji); set("pGambar", p?.gambar); set("pBadge", p?.badge);
  set("pDeskripsi", p?.deskripsi); set("pBahan", p?.bahan); set("pLukis", p?.lukis); set("pFit", p?.fit);
  set("pUkuran", keArray(p?.ukuranTersedia).join(", ")); set("pWarna", keArray(p?.warna).join(", "));
  set("pSizeChart", chartKeTeks(p?.sizeChart)); set("pInfoModel", p?.infoModel); set("pPerawatan", p?.perawatan);
  $("#judulFormProduk").textContent = p ? "Edit Produk" : "Tambah Produk (Baju Lukis / Kulot)";
}
async function simpanProduk(e){
  e.preventDefault();
  const idLama = $("#produkId").value;
  const data = {
    id: idLama || "p" + Date.now(),
    nama: $("#pNama").value.trim(),
    kategori: $("#pKategori").value,
    harga: Number($("#pHarga").value) || 0,
    hargaCoret: Number($("#pHargaCoret").value) || 0,
    stok: Number($("#pStok").value) || 0,
    emoji: $("#pEmoji").value.trim() || "🎨",
    gambar: $("#pGambar").value.trim(),
    badge: $("#pBadge").value.trim(),
    deskripsi: $("#pDeskripsi").value.trim(),
    bahan: $("#pBahan").value.trim(),
    lukis: $("#pLukis").value.trim(),
    fit: $("#pFit").value.trim(),
    ukuranTersedia: keArray($("#pUkuran").value),
    warna: keArray($("#pWarna").value),
    sizeChart: teksKeChart($("#pSizeChart").value),
    infoModel: $("#pInfoModel").value.trim(),
    perawatan: $("#pPerawatan").value.trim(),
  };
  if (!data.nama) return;
  const lama = idLama ? produkById(idLama) : null;
  const lengkap = { rating: lama?.rating ?? 5, terjual: lama?.terjual ?? 0, ...data };
  produk = idLama ? produk.map((p) => p.id === idLama ? lengkap : p) : [lengkap, ...produk];
  simpan(KUNCI_PRODUK, produk);
  let gagalSinkron = false;
  if (modeOnline) {
    try {
      const hasil = idLama
        ? await apiJson(`/api/produk/${encodeURIComponent(idLama)}`, { method: "PUT", body: JSON.stringify(lengkap) })
        : await apiJson("/api/produk", { method: "POST", body: JSON.stringify(lengkap) });
      if (Array.isArray(hasil.produk)) { produk = hasil.produk; simpan(KUNCI_PRODUK, produk); }
    } catch { gagalSinkron = true; }
  } else if (tokenGh()) {
    if (!await simpanKeGitHub("products.json", produk, idLama ? "Update produk via dashboard HP" : "Tambah produk via dashboard HP")) gagalSinkron = true;
  }
  isiFormProduk(null); renderProduk(); renderAdmin();
  if (gagalSinkron) toast("⚠️ GAGAL tersinkron ke server — sesi admin mungkin habis. Login ulang, lalu simpan lagi.");
  else toast(idLama ? "✅ Produk diperbarui & tersinkron" : "✅ Koleksi baru ditambahkan & tersinkron");
}

/* ---------- Event ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-tutup]");
  if (t) tutupModal(t.dataset.tutup);
  if (e.target.classList.contains("modal")) tutupModal(e.target.id);

  if (e.target.closest("#btnAdmin, [data-buka-admin]")) { renderAdmin(); bukaModal("modalAdmin"); }

  const chip = e.target.closest("[data-kat]");
  if (chip) {
    if (chip.dataset.kat === "__promo") { promoSaja = !promoSaja; if (promoSaja) kategoriAktif = "Semua"; }
    else { kategoriAktif = chip.dataset.kat; promoSaja = false; }
    renderProduk();
    if (chip.classList.contains("kat-card")) document.getElementById("katalog")?.scrollIntoView({ behavior:"smooth" });
  }
  const detail = e.target.closest("[data-detail]");
  if (detail) bukaDetail(detail.dataset.detail);

  const tambah = e.target.closest("[data-tambah]");
  if (tambah) tambahKeKeranjang(tambah.dataset.tambah, 1);

  const kurang = e.target.closest("[data-kurang]");
  if (kurang) { const it = keranjang[Number(kurang.dataset.kurang)]; if (it) it.jumlah = Math.max(0, it.jumlah - 1); keranjang = keranjang.filter((i) => i.jumlah > 0); simpan(KUNCI_KERANJANG, keranjang); renderKeranjang(); }
  const tambahQty = e.target.closest("[data-tambah-qty]");
  if (tambahQty) { const it = keranjang[Number(tambahQty.dataset.tambahQty)]; const p = it && produkById(it.id); if (it && p) it.jumlah = Math.min(Number(p.stok) || 999, it.jumlah + 1); simpan(KUNCI_KERANJANG, keranjang); renderKeranjang(); }
  const hapusItem = e.target.closest("[data-hapus]");
  if (hapusItem) { keranjang.splice(Number(hapusItem.dataset.hapus), 1); simpan(KUNCI_KERANJANG, keranjang); renderKeranjang(); }

  const edit = e.target.closest("[data-edit]");
  if (edit) { isiFormProduk(produkById(edit.dataset.edit)); $("#formProduk")?.scrollIntoView({ behavior:"smooth", block:"start" }); }
  const hapusProduk = e.target.closest("[data-hapus-produk]");
  if (hapusProduk) {
    const p = produkById(hapusProduk.dataset.hapusProduk);
    if (p && confirm(`Hapus koleksi "${p.nama}"?`)) {
      produk = produk.filter((x) => x.id !== p.id);
      keranjang = keranjang.filter((i) => i.id !== p.id);
      simpan(KUNCI_PRODUK, produk); simpan(KUNCI_KERANJANG, keranjang);
      if (modeOnline) apiJson(`/api/produk/${encodeURIComponent(p.id)}`, { method: "DELETE" }).catch(() => toast("⚠️ Gagal sinkron hapus ke server (cek login admin)"));
      else if (tokenGh()) simpanKeGitHub("products.json", produk, "Hapus produk via dashboard HP").then((ok) => { if (!ok) toast("⚠️ Gagal simpan hapus ke GitHub (cek token)"); });
      renderProduk(); renderKeranjang(); renderAdmin(); toast("🗑️ Koleksi dihapus");
    }
  }
});
document.addEventListener("change", (e) => {
  const j = e.target.closest("[data-jumlah]");
  if (j) {
    const it = keranjang[Number(j.dataset.jumlah)];
    const p = it && produkById(it.id);
    if (it && p) it.jumlah = Math.max(1, Math.min(Number(p.stok) || 999, parseInt(j.value) || 1));
    keranjang = keranjang.filter((i) => i.jumlah > 0);
    simpan(KUNCI_KERANJANG, keranjang); renderKeranjang();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { tutupKeranjang(); for (const m of document.querySelectorAll(".modal")) if (!m.hidden) tutupModal(m.id); document.body.style.overflow = ""; }
});

for (const sel of ["#inputCari", "#inputCariMobile"]) {
  document.querySelector(sel)?.addEventListener("input", (e) => {
    kataKunci = e.target.value;
    for (const s2 of ["#inputCari", "#inputCariMobile"]) { const el = document.querySelector(s2); if (el && el !== e.target) el.value = kataKunci; }
    renderProduk();
  });
}
$("#selectUrut")?.addEventListener("change", (e) => { urutan = e.target.value; renderProduk(); });
$("#btnPromo")?.addEventListener("click", () => { promoSaja = true; kategoriAktif = "Semua"; renderProduk(); document.getElementById("katalog").scrollIntoView({ behavior:"smooth" }); });
$("#btnResetFilter")?.addEventListener("click", () => { kataKunci = ""; kategoriAktif = "Semua"; promoSaja = false; for (const s of ["#inputCari","#inputCariMobile"]) { const el = document.querySelector(s); if (el) el.value = ""; } renderProduk(); });
$("#brandLink")?.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top:0, behavior:"smooth" }); });

$("#btnKeranjang")?.addEventListener("click", bukaKeranjang);
$("#btnTutupKeranjang")?.addEventListener("click", tutupKeranjang);
$("#btnLanjutBelanja")?.addEventListener("click", tutupKeranjang);
$("#overlay")?.addEventListener("click", tutupKeranjang);
$("#btnCheckout")?.addEventListener("click", () => { if (!keranjang.length) return; renderRingkasanOrder(); tutupKeranjang(); bukaModal("modalCheckout"); });
$("#formCheckout")?.addEventListener("submit", prosesCheckout);

const ubahQtyDetail = (delta) => { const el = $("#detailJumlah"); el.value = Math.max(1, (parseInt(el.value) || 1) + delta); };
$("#detailKurang")?.addEventListener("click", () => ubahQtyDetail(-1));
$("#detailTambah")?.addEventListener("click", () => ubahQtyDetail(1));
$("#detailKeranjang")?.addEventListener("click", () => {
  if (!produkDetail) return;
  tambahKeKeranjang(produkDetail.id, parseInt($("#detailJumlah").value) || 1, $("#detailUkuran").value, $("#detailWarna").value);
  tutupModal("modalDetail"); bukaKeranjang();
});
$("#detailBeliLangsung")?.addEventListener("click", () => {
  if (!produkDetail) return;
  tambahKeKeranjang(produkDetail.id, parseInt($("#detailJumlah").value) || 1, $("#detailUkuran").value, $("#detailWarna").value);
  tutupModal("modalDetail"); renderRingkasanOrder(); bukaModal("modalCheckout");
});

$("#formPengaturan")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  pengaturan.namaToko = $("#setNamaToko").value.trim() || "Butik DEVAN";
  pengaturan.waPenjual = $("#setWaPenjual").value.replace(/\D/g, "") || pengaturan.waPenjual;
  pengaturan.lokasi = $("#setLokasi").value.trim() || pengaturan.lokasi;
  pengaturan.jamOperasional = $("#setJam").value.trim() || pengaturan.jamOperasional;
  pengaturan.instagram = $("#setInstagram").value.trim();
  pengaturan.tiktok = $("#setTiktok").value.trim();
  pengaturan.tentangIntro = $("#setTentangIntro").value;
  pengaturan.tentangKonsep = $("#setTentangKonsep").value;
  pengaturan.tentangReal = $("#setTentangReal").value;
  pengaturan.tentangJadwal = $("#setTentangJadwal").value;
  pengaturan.tentangRetur = $("#setTentangRetur").value;
  const tokenInput = $("#setTokenGitHub");
  if (tokenInput) { const t = tokenInput.value.trim(); if (t) { try { localStorage.setItem(KUNCI_TOKEN_GH, t); } catch {} } else { try { localStorage.removeItem(KUNCI_TOKEN_GH); } catch {} } }
  simpan(KUNCI_PENGATURAN, pengaturan); terapkanPengaturan();
  if (modeOnline) {
    try {
      const hasil = await apiJson("/api/pengaturan", { method: "PUT", body: JSON.stringify(pengaturan) });
      if (hasil.pengaturan) { pengaturan = { ...PENGATURAN_AWAL, ...hasil.pengaturan }; simpan(KUNCI_PENGATURAN, pengaturan); terapkanPengaturan(); }
    } catch {
      toast("⚠️ GAGAL tersinkron ke server — sesi admin mungkin habis. Login ulang di dashboard, lalu klik Simpan lagi. Perubahan belum tampil ke pembeli.");
      return;
    }
  } else if (tokenGh()) {
    if (!await simpanKeGitHub("settings.json", pengaturan, "Update pengaturan via dashboard HP")) {
      toast("⚠️ GAGAL tersimpan ke GitHub — cek token (repo butik-devan, izin Contents Read+Write). Perubahan belum tampil ke pembeli.");
      return;
    }
    modePublik = true;
  }
  toast(modeOnline ? "✅ Profil & kontak butik disimpan & tersinkron ke semua pembeli" : "✅ Profil & kontak butik disimpan (lokal)");
});
$("#formProduk")?.addEventListener("submit", simpanProduk);
$("#btnBatalEdit")?.addEventListener("click", () => isiFormProduk(null));
$("#btnCekGitHub")?.addEventListener("click", async () => {
  if (!tokenGh()) { toast("Isi Token GitHub dulu, lalu klik Simpan Pengaturan"); return; }
  try { const r = await ghBacaJson("products.json"); toast(`✅ GitHub terhubung — ${r.data.length} produk terbaca dari repo`); }
  catch { toast("⚠️ Tes gagal — cek token (repo butik-devan, izin Contents Read+Write)"); }
});
$("#btnResetData")?.addEventListener("click", async () => {
  if (!confirm("Kembalikan koleksi ke contoh baju lukis & kulot? Perubahan produk Anda akan dihapus.")) return;
  produk = structuredClone(PRODUK_CONTOH); keranjang = [];
  simpan(KUNCI_PRODUK, produk); simpan(KUNCI_KERANJANG, keranjang);
  if (modeOnline) {
    try { const hasil = await apiJson("/api/produk/reset", { method: "POST", body: "{}" }); if (Array.isArray(hasil.produk)) { produk = hasil.produk; simpan(KUNCI_PRODUK, produk); } }
    catch { toast("⚠️ Reset lokal berhasil, gagal sinkron server (cek login admin)"); }
  } else if (tokenGh()) {
    if (!await simpanKeGitHub("products.json", produk, "Reset koleksi via dashboard HP")) toast("⚠️ Reset lokal berhasil, gagal simpan ke GitHub (cek token)");
  }
  isiFormProduk(null); renderProduk(); renderKeranjang(); renderAdmin();
  toast("↺ Koleksi contoh dipulihkan");
});

const pesanUmum = () => `Halo ${pengaturan.namaToko}, saya mau tanya-tanya dulu soal baju lukis / kulotnya — terutama soal size yang cocok. Terima kasih!`;
$("#fabWa")?.addEventListener("click", () => bukaWa(pesanUmum()));
$("#linkWaFooter")?.addEventListener("click", () => bukaWa(pesanUmum()));
$("#btnKeranjangMobile")?.addEventListener("click", bukaKeranjang);
$("#btnChatMobile")?.addEventListener("click", () => bukaWa(pesanUmum()));
$("#btnChatShop")?.addEventListener("click", () => bukaWa(pesanUmum()));
$("#navBeranda")?.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top:0, behavior:"smooth" }); });

/* ---------- Init ---------- */
const elTahun = $("#tahun"); if (elTahun) elTahun.textContent = new Date().getFullYear();
terapkanPengaturan();
renderProduk();
mulaiHitungMundur();
renderKeranjang();
renderAdmin();
cekSesiPenjual();
sinkronDariServer().then((online) => { if (online) { terapkanPengaturan(); renderProduk(); renderKeranjang(); renderAdmin(); } });
