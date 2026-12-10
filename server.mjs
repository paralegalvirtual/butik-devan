import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

/* Butik DEVAN — backend sinkron produk (tanpa dependensi, Node >= 22).
   Jalankan: node server.mjs   (PORT default 5174)
   Env: PORT, ADMIN_PASSWORD (default admin123 — ganti via dashboard/env), DB_PATH */

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5174;
const DB_PATH = process.env.DB_PATH || path.join(ROOT, "data", "butik-devan.sqlite");
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS produk (id TEXT PRIMARY KEY, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS pengaturan (id INTEGER PRIMARY KEY CHECK (id = 1), data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS pesanan (id TEXT PRIMARY KEY, data TEXT NOT NULL, dibuat TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sesi (token TEXT PRIMARY KEY, dibuat INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY CHECK (id = 1), salt TEXT NOT NULL, hash TEXT NOT NULL);
`);

/* ---- seed produk awal ---- */
function semuaProduk() {
  return db.prepare("SELECT data FROM produk ORDER BY rowid").all().map((r) => JSON.parse(r.data));
}
if (db.prepare("SELECT COUNT(*) AS n FROM produk").get().n === 0) {
  const seed = JSON.parse(fs.readFileSync(path.join(ROOT, "products.json"), "utf8"));
  const tambah = db.prepare("INSERT INTO produk (id, data) VALUES (?, ?)");
  db.exec("BEGIN");
  try { for (const p of seed) tambah.run(p.id, JSON.stringify(p)); db.exec("COMMIT"); }
  catch (e) { db.exec("ROLLBACK"); throw e; }
  console.log(`Seed awal: ${seed.length} produk dimasukkan.`);
}
if (!db.prepare("SELECT data FROM pengaturan WHERE id = 1").get()) {
  db.prepare("INSERT INTO pengaturan (id, data) VALUES (1, ?)").run(JSON.stringify({
    namaToko: "Butik DEVAN", waPenjual: "6281234567890", lokasi: "Gresik, Jawa Timur",
    jamOperasional: "Senin–Sabtu, 08.00–20.00 WIB", instagram: "@butik.devan", tiktok: "@butik.devan",
  }));
}

/* ---- kata sandi admin (scrypt) ---- */
function hashSandi(sandi, salt = crypto.randomBytes(16).toString("hex")) {
  return { salt, hash: crypto.scryptSync(sandi, salt, 64).toString("hex") };
}
function cekSandi(sandi, salt, hash) {
  const uji = crypto.scryptSync(String(sandi || ""), salt, 64);
  return crypto.timingSafeEqual(uji, Buffer.from(hash, "hex"));
}
if (!db.prepare("SELECT id FROM admin WHERE id = 1").get()) {
  const awal = process.env.ADMIN_PASSWORD || "admin123";
  const { salt, hash } = hashSandi(awal);
  db.prepare("INSERT INTO admin (id, salt, hash) VALUES (1, ?, ?)").run(salt, hash);
  console.log("Kata sandi admin awal disiapkan (ganti setelah login pertama).");
}

/* ---- sesi ---- */
const SESI_MS = 12 * 60 * 60 * 1000;
function sesiBaru() {
  const token = crypto.randomBytes(32).toString("hex");
  db.prepare("INSERT INTO sesi (token, dibuat) VALUES (?, ?)").run(token, Date.now());
  return token;
}
function sesiValid(req) {
  const token = (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith("sesiAdmin="))?.slice("sesiAdmin=".length);
  if (!token) return false;
  const baris = db.prepare("SELECT dibuat FROM sesi WHERE token = ?").get(token);
  if (!baris) return false;
  if (Date.now() - baris.dibuat > SESI_MS) { db.prepare("DELETE FROM sesi WHERE token = ?").run(token); return false; }
  return true;
}

/* ---- util HTTP ---- */
function json(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}
function bacaBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => { data += c; if (data.length > 1_000_000) req.destroy(); });
    req.on("end", () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error("JSON tidak valid")); } });
    req.on("error", reject);
  });
}
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const DILARANG = new Set(["/server.mjs", "/products.json", "/package.json"]);
function sajikanStatis(req, res, pathname) {
  if (DILARANG.has(pathname) || pathname.startsWith("/data/")) return json(res, 404, { error: "Tidak ditemukan" });
  const target = path.normalize(path.join(ROOT, pathname === "/" ? "index.html" : pathname));
  if (!target.startsWith(ROOT)) return json(res, 403, { error: "Terlarang" });
  fs.readFile(target, (err, isi) => {
    if (err) return json(res, 404, { error: "Tidak ditemukan" });
    res.writeHead(200, { "Content-Type": MIME[path.extname(target)] || "application/octet-stream" });
    res.end(isi);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const p = url.pathname;
  const metode = req.method;
  try {
    /* ----- API publik ----- */
    if (p === "/api/produk" && metode === "GET") return json(res, 200, semuaProduk());
    if (p === "/api/pengaturan" && metode === "GET") {
      return json(res, 200, JSON.parse(db.prepare("SELECT data FROM pengaturan WHERE id = 1").get().data));
    }
    if (p === "/api/auth/session" && metode === "GET") return json(res, 200, { admin: sesiValid(req) });
    if (p === "/api/auth/login" && metode === "POST") {
      const { password } = await bacaBody(req);
      const a = db.prepare("SELECT salt, hash FROM admin WHERE id = 1").get();
      if (!a || !cekSandi(password, a.salt, a.hash)) return json(res, 401, { error: "Kata sandi salah" });
      const token = sesiBaru();
      res.setHeader("Set-Cookie", `sesiAdmin=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESI_MS / 1000}`);
      return json(res, 200, { admin: true });
    }
    if (p === "/api/pesanan" && metode === "POST") {
      const { items, pembeli, nomorOrder } = await bacaBody(req);
      if (!Array.isArray(items) || !items.length) return json(res, 400, { error: "Pesanan kosong" });
      const idOrder = (typeof nomorOrder === "string" && /^[A-Za-z0-9-]+$/.test(nomorOrder)) ? nomorOrder : "BD-" + Date.now().toString().slice(-8);
      db.exec("BEGIN");
      try {
        for (const it of items) {
          const baris = db.prepare("SELECT data FROM produk WHERE id = ?").get(it.id);
          if (!baris) continue;
          const prod = JSON.parse(baris.data);
          prod.stok = Math.max(0, (Number(prod.stok) || 0) - (Number(it.jumlah) || 0));
          db.prepare("UPDATE produk SET data = ? WHERE id = ?").run(JSON.stringify(prod), it.id);
        }
        db.prepare("INSERT INTO pesanan (id, data, dibuat) VALUES (?, ?, ?)").run(idOrder, JSON.stringify({ items }), new Date().toISOString());
        db.exec("COMMIT");
      } catch (e) { db.exec("ROLLBACK"); throw e; }
      return json(res, 200, { ok: true, idOrder, produk: semuaProduk() });
    }

    /* ----- API khusus admin (perlu login) ----- */
    if (p.startsWith("/api/")) {
      if (!sesiValid(req)) return json(res, 401, { error: "Harus login admin" });
      if (p === "/api/auth/logout" && metode === "POST") {
        const token = (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith("sesiAdmin="))?.slice(10);
        if (token) db.prepare("DELETE FROM sesi WHERE token = ?").run(token);
        res.setHeader("Set-Cookie", "sesiAdmin=; HttpOnly; Path=/; Max-Age=0");
        return json(res, 200, { ok: true });
      }
      if (p === "/api/auth/ganti-sandi" && metode === "POST") {
        const { passwordBaru } = await bacaBody(req);
        if (!passwordBaru || String(passwordBaru).length < 6) return json(res, 400, { error: "Kata sandi baru minimal 6 karakter" });
        const { salt, hash } = hashSandi(String(passwordBaru));
        db.prepare("UPDATE admin SET salt = ?, hash = ? WHERE id = 1").run(salt, hash);
        return json(res, 200, { ok: true });
      }
      if (p === "/api/produk" && metode === "POST") {
        const prod = await bacaBody(req);
        if (!prod.id || !prod.nama) return json(res, 400, { error: "Nama produk wajib" });
        prod.harga = Number(prod.harga) || 0;
        db.prepare("INSERT INTO produk (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data").run(prod.id, JSON.stringify(prod));
        return json(res, 200, { ok: true, produk: semuaProduk() });
      }
      const mProduk = p.match(/^\/api\/produk\/([^/]+)$/);
      if (mProduk && metode === "PUT") {
        const prod = await bacaBody(req);
        const id = decodeURIComponent(mProduk[1]);
        const lama = db.prepare("SELECT data FROM produk WHERE id = ?").get(id);
        if (!lama) return json(res, 404, { error: "Produk tidak ditemukan" });
        db.prepare("UPDATE produk SET data = ? WHERE id = ?").run(JSON.stringify({ ...JSON.parse(lama.data), ...prod, id }), id);
        return json(res, 200, { ok: true, produk: semuaProduk() });
      }
      if (mProduk && metode === "DELETE") {
        db.prepare("DELETE FROM produk WHERE id = ?").run(decodeURIComponent(mProduk[1]));
        return json(res, 200, { ok: true, produk: semuaProduk() });
      }
      if (p === "/api/produk/reset" && metode === "POST") {
        const seed = JSON.parse(fs.readFileSync(path.join(ROOT, "products.json"), "utf8"));
        db.exec("DELETE FROM produk; BEGIN");
        try {
          const tambah = db.prepare("INSERT INTO produk (id, data) VALUES (?, ?)");
          for (const prod of seed) tambah.run(prod.id, JSON.stringify(prod));
          db.exec("COMMIT");
        } catch (e) { db.exec("ROLLBACK"); throw e; }
        return json(res, 200, { ok: true, produk: semuaProduk() });
      }
      if (p === "/api/pengaturan" && metode === "PUT") {
        const data = await bacaBody(req);
        if (typeof data !== "object" || !data) return json(res, 400, { error: "Data tidak valid" });
        db.prepare("UPDATE pengaturan SET data = ? WHERE id = 1").run(JSON.stringify(data));
        return json(res, 200, { ok: true, pengaturan: data });
      }
      return json(res, 404, { error: "Endpoint tidak ditemukan" });
    }

    /* ----- statis ----- */
    if (metode === "GET" || metode === "HEAD") return sajikanStatis(req, res, decodeURIComponent(p));
    return json(res, 405, { error: "Metode tidak diizinkan" });
  } catch (e) {
    console.error(e);
    return json(res, 500, { error: "Kesalahan server" });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Butik DEVAN berjalan di http://localhost:${PORT} (API + toko + admin satu port)`);
});
