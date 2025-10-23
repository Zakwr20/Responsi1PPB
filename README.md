# 👟 REST API Daftar Barang Cuci Sepatu

## Deskripsi Umum

Proyek ini merupakan tugas responsi untuk modul Pembuatan API dengan JavaScript. API ini dibuat menggunakan **Node.js** dan **Express.js**, berfungsi untuk mengelola data sepatu yang sedang dicuci pada sebuah layanan jasa cuci sepatu.

Tujuan utama proyek ini adalah untuk mempermudah proses pencatatan, pemantauan, dan pembaruan status cucian sepatu secara digital melalui REST API sederhana.

## 🎯 Tujuan

* Mengimplementasikan konsep CRUD (Create, Read, Update, Delete) dalam REST API.
* Meningkatkan pemahaman penggunaan Express.js sebagai framework backend.
* Mengelola data menggunakan database **Supabase** (PostgreSQL).
* Membangun sistem pencatatan yang relevan dengan kebutuhan bisnis nyata.
* Melakukan deployment API ke server publik (**Vercel**).

## ✨ Fitur Utama API

| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/items` | Menampilkan seluruh daftar sepatu yang sedang dicuci. |
| `POST` | `/items` | Menambahkan data sepatu baru ke dalam daftar. |
| `PUT` | `/items/:id` | Memperbarui status sepatu (misalnya dari "Sedang Dicuci" menjadi "Selesai"). |
| `DELETE` | `/items/:id` | Menghapus data sepatu yang sudah selesai dicuci. |

### ⭐ Bonus Fitur

API ini juga dilengkapi dengan fitur filter berdasarkan status, misalnya:
`GET /items?status=Selesai` akan menampilkan hanya sepatu yang sudah selesai dicuci.

## 💾 Struktur Data

Tabel `cucian_sepatu` di Supabase memiliki struktur sebagai berikut:

| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `BIGINT` | Nomor unik sepatu (Primary Key, Auto-increment). |
| `nama` | `TEXT` | Nama sepatu atau merek (misal: "Nike Air Force 1"). |
| `status` | `TEXT` | Status proses cuci (Default: "Sedang Dicuci"). |
| `tanggal_masuk` | `DATE` | Tanggal sepatu diterima (Default: Hari ini). |
| `tanggal_selesai` | `DATE` | Tanggal sepatu selesai dicuci (Boleh NULL). |

## ⚙️ Teknologi yang Digunakan

* **Node.js**: Runtime environment untuk menjalankan JavaScript di sisi server.
* **Express.js**: Framework untuk membangun REST API.
* **Supabase**: Platform Backend-as-a-Service, digunakan sebagai database PostgreSQL.
* **Vercel**: Platform untuk deployment API agar bisa diakses publik.

## 🚀 Contoh Request dan Response

**Endpoint Utama:** `[GANTI DENGAN LINK VERCEL ANDA]`

---

### 1. GET /items
**Deskripsi:** Mendapatkan semua data sepatu.
**Response (200 OK):**
```json
[
  {
    "id": 1,
    "nama": "Converse Chuck Taylor",
    "status": "Selesai",
    "tanggal_masuk": "2025-10-01",
    "tanggal_selesai": "2025-10-03"
  },
  {
    "id": 2,
    "nama": "Nike Air Max",
    "status": "Sedang Dicuci",
    "tanggal_masuk": "2025-10-08",
    "tanggal_selesai": null
  }
]

