"use strict";
/* Dashboard Penjual Butik DEVAN.
   Mode server (server.mjs): login & ganti sandi lewat API + cookie sesi HttpOnly.
   Mode cadangan (dibuka statis/file tanpa server): hash demo lokal, password awal admin123. */

const KUNCI_SANDI = "butikDevanKataSandiV1";
const KUNCI_SESI = "butikDevanSesiAdminV1";
const PASSWORD_AWAL = "admin123";
let modeServer = false;

function hashDemo(teks){
  let h = 5381;
  const str = "devan-butik::" + teks;
  for (let r = 0; r < 2000; r++) {
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h + str.charCodeAt(i) + r) >>> 0;
      h ^= h >>> 13;
    }
  }
  return "h" + h.toString(16);
}
function sandiTersimpan(){
  let v = localStorage.getItem(KUNCI_SANDI);
  if (!v) { v = hashDemo(PASSWORD_AWAL); localStorage.setItem(KUNCI_SANDI, v); }
  return v;
}
function sudahLoginLokal(){ return sessionStorage.getItem(KUNCI_SESI) === "1"; }

function tampilkanDashboard(){
  const d = document.getElementById("dashboard"), g = document.getElementById("gerbangLogin");
  if (d) d.hidden = false;
  if (g) g.hidden = true;
  document.body.style.overflow = "";
  updateStatistik();
}
function tampilkanLogin(){
  const d = document.getElementById("dashboard"), g = document.getElementById("gerbangLogin");
  if (d) d.hidden = true;
  if (g) g.hidden = false;
  const err = document.getElementById("loginError"); if (err) err.hidden = true;
  const input = document.getElementById("inputKataSandi"); if (input) { input.value = ""; input.focus(); }
}

function updateStatistik(){
  let daftar = [];
  try { daftar = (typeof produk !== "undefined" && Array.isArray(produk)) ? produk : JSON.parse(localStorage.getItem("butikDevanProdukV3") || "[]"); } catch { daftar = []; }
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set("statTotalProduk", daftar.length);
  set("statStokMenipis", daftar.filter((p) => Number(p.stok) <= 3).length);
  set("statTerjual", daftar.reduce((s, p) => s + (Number(p.terjual) || 0), 0).toLocaleString("id-ID"));
  set("statNilaiStok", typeof rp === "function" ? rp(daftar.reduce((s, p) => s + (Number(p.harga) || 0) * (Number(p.stok) || 0), 0)) : "-");
  const elPromo = document.getElementById("daftarPromoAdmin");
  if (elPromo) {
    const promo = daftar.filter((p) => (Number(p.hargaCoret) || 0) > (Number(p.harga) || 0))
      .sort((a, b) => (1 - b.harga / b.hargaCoret) - (1 - a.harga / a.hargaCoret));
    const tampil = (s) => (typeof esc === "function" ? esc(s) : String(s ?? ""));
    elPromo.innerHTML = promo.length
      ? promo.map((p) => {
          const d = Math.round((1 - p.harga / p.hargaCoret) * 100);
          return `<div class="row" style="border-bottom:1px dashed var(--line);padding:5px 0"><span>⚡ ${tampil(p.nama)}</span><strong style="color:var(--primary)">-${d}% · ${typeof rp === "function" ? rp(p.harga) : p.harga} <s style="color:var(--muted);font-weight:500">${typeof rp === "function" ? rp(p.hargaCoret) : p.hargaCoret}</s></strong></div>`;
        }).join("")
      : `<p class="hint">Belum ada produk diskon. Isi Harga Coret lebih besar dari Harga pada form produk di bawah untuk mulai Flash Sale.</p>`;
  }
}

/* Deteksi mode server, lalu putuskan tampil login/dashboard */
(async function initAdmin(){
  if (location.protocol.startsWith("http")) {
    try {
      const r = await fetch("/api/auth/session", { credentials: "same-origin" });
      if (r.ok) {
        modeServer = true;
        const s = await r.json();
        if (s.admin) { tampilkanDashboard(); return; }
        tampilkanLogin(); return;
      }
    } catch {}
  }
  modeServer = false;
  sandiTersimpan();
  if (sudahLoginLokal()) tampilkanDashboard(); else tampilkanLogin();
})();

document.getElementById("formLogin")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = document.getElementById("inputKataSandi");
  const err = document.getElementById("loginError");
  const gagal = () => { if (err) err.hidden = false; if (input) input.focus(); };
  if (modeServer && typeof apiJson === "function") {
    try {
      await apiJson("/api/auth/login", { method: "POST", body: JSON.stringify({ password: input?.value || "" }) });
      sessionStorage.setItem(KUNCI_SESI, "1");
      tampilkanDashboard();
      if (typeof toast === "function") toast("🔓 Selamat datang kembali, Admin!");
    } catch { gagal(); }
    return;
  }
  if (hashDemo(input?.value || "") === sandiTersimpan()) {
    sessionStorage.setItem(KUNCI_SESI, "1");
    tampilkanDashboard();
    if (typeof toast === "function") toast("🔓 Selamat datang kembali, Admin!");
  } else gagal();
});

document.getElementById("btnKeluar")?.addEventListener("click", async () => {
  if (modeServer && typeof apiJson === "function") {
    try { await apiJson("/api/auth/logout", { method: "POST", body: "{}" }); } catch {}
  }
  sessionStorage.removeItem(KUNCI_SESI);
  tampilkanLogin();
  if (typeof toast === "function") toast("🚪 Anda sudah keluar dari dashboard");
});

/* Ganti kata sandi lewat form Pengaturan (field setKataSandi) */
document.getElementById("formPengaturan")?.addEventListener("submit", async () => {
  const baru = (document.getElementById("setKataSandi")?.value || "").trim();
  if (!baru) return;
  const bersihkan = () => { const f = document.getElementById("setKataSandi"); if (f) f.value = ""; };
  if (baru.length < 6) {
    if (typeof toast === "function") toast("⚠️ Kata sandi baru minimal 6 karakter — tidak diganti");
    return;
  }
  if (modeServer && typeof apiJson === "function") {
    try {
      await apiJson("/api/auth/ganti-sandi", { method: "POST", body: JSON.stringify({ passwordBaru: baru }) });
      bersihkan();
      if (typeof toast === "function") toast("🔑 Kata sandi admin diperbarui (server)");
    } catch { if (typeof toast === "function") toast("⚠️ Gagal ganti kata sandi di server — cek login"); }
    return;
  }
  localStorage.setItem(KUNCI_SANDI, hashDemo(baru));
  bersihkan();
  if (typeof toast === "function") toast("🔑 Kata sandi admin diperbarui");
});

/* Statistik mengikuti perubahan daftar produk (tambah/edit/hapus) */
const elDaftarAdmin = document.getElementById("daftarAdmin");
if (elDaftarAdmin && typeof MutationObserver !== "undefined") {
  new MutationObserver(updateStatistik).observe(elDaftarAdmin, { childList: true, subtree: true });
}
updateStatistik();
