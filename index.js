import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

// Inisialisasi Express
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Inisialisasi Klien Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// === RUTE API (CRUD) ===

// GET /items (Menampilkan seluruh daftar)
// GET /items?status=Selesai (Bonus Fitur: Filter)
app.get('/items', async (req, res) => {
  const { status } = req.query;
  let query = supabase.from('cucian_sepatu').select('*');

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('id', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});

// POST /items (Menambahkan data baru)
app.post('/items', async (req, res) => {
  const { nama, status, tanggalMasuk } = req.body;

  if (!nama) {
    return res.status(400).json({ message: 'Kolom "nama" wajib diisi.' });
  }

  // Siapkan data untuk dimasukkan
  const itemBaru = {
    nama: nama,
    status: status || 'Sedang Dicuci', // Default jika tidak disediakan
    tanggal_masuk: tanggalMasuk || new Date().toISOString().split('T')[0] // Default ke hari ini
    // tanggal_selesai akan null by default
  };

  const { data, error } = await supabase
    .from('cucian_sepatu')
    .insert(itemBaru)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  // Menggunakan respons dari referensi Anda
  res.status(201).json({ message: "Data sepatu berhasil ditambahkan.", data: data });
});

// PUT /items/:id (Memperbarui status sepatu)
// Catatan: Referensi Anda menggunakan PUT, tapi PATCH lebih umum untuk update sebagian.
// Kita akan tetap pakai PUT sesuai referensi, tapi fungsionalitasnya seperti PATCH.
app.put('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { status, tanggalSelesai } = req.body;

  if (!status && !tanggalSelesai) {
    return res.status(400).json({ message: 'Minimal harus ada "status" atau "tanggalSelesai" untuk update.' });
  }

  const { data, error } = await supabase
    .from('cucian_sepatu')
    .update({ status, tanggal_selesai: tanggalSelesai }) // Update field yang relevan
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Data tidak ditemukan.' });
  
  // Menggunakan respons dari referensi Anda
  res.status(200).json({ message: "Status sepatu berhasil diperbarui.", data: data });
});

// DELETE /items/:id (Menghapus data sepatu)
app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('cucian_sepatu')
    .delete()
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Data tidak ditemukan.' });

  // Menggunakan respons dari referensi Anda
  res.status(200).json({ message: "Data sepatu berhasil dihapus." });
});

// Rute root
app.get('/', (req, res) => {
  res.send('API Layanan Cuci Sepatu (Responsi) berjalan...');
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

export default app;