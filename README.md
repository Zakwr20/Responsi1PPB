# 👟 API Layanan Cuci Sepatu

REST API sederhana untuk mengelola daftar barang (sepatu) dalam layanan cuci sepatu. Dibuat menggunakan Node.js, Express, Supabase, dan di-deploy di Vercel.

## 🎯 Fitur Utama
* CRUD (Create, Read, Update, Delete) untuk item cucian.
* Tracking Status cucian (Diterima, Dicuci, Selesai).
* Filter data berdasarkan status (`GET /items?status=Selesai`).

## 💾 Struktur Data (Tabel `cucian_sepatu`)
| Kolom | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `id` | `BIGINT` (PK) | ID unik cucian. |
| `nama_pelanggan` | `TEXT` | Nama pemilik sepatu. |
| `nama_sepatu` | `TEXT` | Merk/jenis sepatu. |
| `status` | `TEXT` | Status cucian. Default: 'Diterima'. |
| `tanggal_masuk` | `TIMESTAMPTZ`| Waktu item diterima. |

---

## ⚙️ Contoh Request API

**Endpoint Utama:** `[LINK VERCEL ANDA]`

### 1. Create: Menambah Item Baru
`POST /items`
**Body (JSON):**
```json
{
  "nama_pelanggan": "Budi Santoso",
  "nama_sepatu": "Vans Old Skool"
}