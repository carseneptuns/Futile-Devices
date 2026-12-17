# FUTILE DEVICES
*The Beauty of Call Me by Your Name (André Aciman)*

Arsip digital interaktif: React + Vite + Tailwind (`frontend/`) dan Flask + MySQL (`backend/`).

## Fitur
| Halaman | URL | Isi |
|---|---|---|
| Home | `/` | Video hero, intro berbasis scroll, 3 pemeran utama, penulis |
| Cast | `/cast`, `/cast/<slug>` | Direktori dan detail pemeran |
| Place | `/place`, `/place/<slug>` | 10 lokasi syuting dan pemutar musik |
| Postcard | `/postcard` | Buat, simpan, unduh (PNG/JPEG), hapus |
| Notes | `/notes` | Jurnal teks + gambar, simpan, ubah, hapus, ekspor |
| La Foto | `/la-foto` | Olah foto dengan Pillow (bukan AI), unduh, hapus |
| Status | `/status` | Cek koneksi Flask dan MySQL |

## Prasyarat
- Python 3.11+
- Node.js 20.19+ atau 22.12+
- MySQL Server 8.x (disarankan 8.4 LTS)

Semua perintah untuk **Windows PowerShell**, dimulai dari folder `futile-devices`.

## 1. Siapkan MySQL

Buka `backend\database\setup.sql` dan ganti `change-me-database-password` dengan kata sandi Anda.
Lalu masuk ke MySQL (sesuaikan `8.4` dengan versi yang terpasang):

```powershell
cd backend
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p
```

Di prompt `mysql>`:

```sql
SOURCE database/setup.sql;
EXIT;
```

Skrip ini membuat database `futile_devices`, database tes `futile_devices_test`,
dan pengguna `futile_app`. Jangan commit kata sandi Anda ke dalam `setup.sql`.

## 2. Backend (terminal 1)

Anda sudah berada di folder `backend`.

```powershell
python -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_hex(32))"
notepad .env
```

Di `.env`, tempel hasil perintah `secrets` ke `SECRET_KEY` dan isi `DB_PASSWORD`.
Beri tanda kutip ganda jika kata sandi mengandung `#` atau spasi. Lalu:

```powershell
flask --app run db upgrade
flask --app run seed
python run.py
```

`seed` mengisi pemeran, lokasi, dan penulis. Aman dijalankan ulang, tetapi menimpa
perubahan manual pada data tersebut.

## 3. Frontend (terminal 2)

```powershell
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173.

## Tes

Dari `backend` dengan virtual environment aktif dan MySQL menyala:

```powershell
python -m pytest
```

Tes memakai database terpisah (`TEST_DB_NAME`, wajib berakhiran `_test`) yang tabelnya
dihapus dan dibuat ulang setiap kali.

## API

Format: `{"success": true, "data": ...}` atau `{"success": false, "error": {"code", "message"}}`.

| Metode | Endpoint |
|---|---|
| GET | `/api/health`, `/api/author` |
| GET | `/api/cast`, `/api/cast/featured`, `/api/cast/<slug>` |
| GET | `/api/places`, `/api/places/<slug>` |
| POST, GET | `/api/postcards` |
| GET, DELETE | `/api/postcards/<id>` (+ GET `/image`) |
| POST, GET | `/api/notes` |
| GET, PUT, DELETE | `/api/notes/<id>` |
| POST | `/api/photos/upload`, `/api/photos/generate` |
| GET | `/api/photos`, `/api/photos/<id>` (+ `/original`, `/result`) |
| DELETE | `/api/photos/<id>` |

Permintaan `POST`, `PUT`, `DELETE` wajib menyertakan header `X-Futile-Client: 1`.

## Database

`visitors` → `postcards`, `journal_entries`, `generated_photos`
`cast_members` → `cast_social_links`
`authors` → `author_works`
`locations`

Setelah mengubah model:

```powershell
flask --app run db migrate -m "jelaskan perubahan"
flask --app run db upgrade
```

## Kepemilikan dan keamanan
- Tidak ada akun. Browser mendapat cookie acak `HttpOnly`; database hanya menyimpan hash-nya.
- Kartu pos, catatan, dan foto hanya bisa dilihat browser pembuatnya.
  **Menghapus cookie berarti kehilangan akses ke data tersebut.**
- Unggahan diperiksa (ekstensi, MIME, isi gambar, ukuran), disimpan ulang sebagai JPEG
  tanpa metadata, dengan nama acak.

## Mengganti media placeholder
Semua gambar dan video bawaan adalah karya placeholder buatan `tools/make_placeholders.py`.
Foto pemeran, cuplikan film, dan lagu tidak disertakan karena berhak cipta.
Ganti dengan file milik Anda memakai **nama yang sama**:

- `frontend/public/images/` (lihat README di dalamnya)
- `frontend/public/videos/hero.mp4` dan `videos/cast/<slug>.mp4`
- `frontend/public/audio/mystery-of-love.mp3`

Font di `backend/app/assets/fonts/` berlisensi SIL OFL (lisensi disertakan).

## Mode produksi (satu server)

Satu proses melayani situs dan API sekaligus, tanpa Vite.

```powershell
cd frontend
npm run build
cd ..\backend
.\.venv\Scripts\Activate.ps1
python serve.py
```

Buka http://127.0.0.1:5000.

## Sebelum dibuka ke internet
- Pasang HTTPS (reverse proxy), lalu set `COOKIE_SECURE=1`.
- Penulisan dibatasi `WRITES_PER_MINUTE` per alamat, disimpan di memori satu proses.
  Di belakang reverse proxy, semua pengunjung tampak berasal dari satu alamat, jadi
  konfigurasikan alamat asli di Waitress (`trusted_proxy`) terlebih dahulu.
- Cadangkan database dan `backend/app/uploads/`.
- Periksa ulang data pemeran dan tautan media sosial di `backend/app/seed/data.py`.

## Font
Libre Franklin untuk situs, Courier Prime untuk teks "ketikan" (jurnal, kartu pos, keterangan foto).
Untuk menggantinya di situs: ubah `--font-display`, `--font-sans`, `--font-type` di
`frontend/src/index.css` dan impor di `frontend/src/main.jsx`. Canvas (`postcardRenderer.js`,
`exportNotebook.js`, `Notebook.jsx`) dan La Foto (`composer.py`) menyebut font secara langsung.

## Masalah umum
| Gejala | Solusi |
|---|---|
| `Missing setting ...` | `.env` belum ada atau masih berisi `change-me` |
| Halaman menampilkan "server did not answer" | Jalankan `python run.py` |
| `/status` menunjukkan MySQL tidak tersambung | Pastikan layanan MySQL menyala dan kata sandi cocok |
| Daftar pemeran atau lokasi kosong | Jalankan `flask --app run seed` |
| `Port 5173 is already in use` | Hentikan server Vite yang lain |
| `Cannot find module 'autoprefixer'` | Ada `postcss.config.js` dari proyek lain; hapus atau ganti namanya |
