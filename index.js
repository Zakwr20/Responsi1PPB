import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

// Inisialisasi Express
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Membaca body JSON dari request

// Inisialisasi Klien Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// === RUTE API (CRUD) ===

// 1. READ (GET /items dan GET /items?status=...)
app.get('/items', async (req, res) => {
  const { status } = req.query;
  let query = supabase.from('cucian_sepatukuy').select('*'); // <--- GANTI DI SINI

  if (status) {
    query = query.eq('status', status);
  }
  
  const { data, error } = await query.order('id', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});

// 2. CREATE (POST /items)
app.post('/items', async (req, res) => {
  const { nama, status, tanggalMasuk } = req.body;

  if (!nama) {
    return res.status(400).json({ message: 'Kolom "nama" wajib diisi.' });
  }

  const itemBaru = {
    nama: nama,
    status: status || 'Sedang Dicuci',
    tanggal_masuk: tanggalMasuk || new Date().toISOString().split('T')[0]
  };

  const { data, error } = await supabase
    .from('cucian_sepatukuy') // <--- GANTI DI SINI
    .insert(itemBaru)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: "Data sepatu berhasil ditambahkan.", data: data });
});

// 3. UPDATE (PUT /items/:id)
app.put('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { status, tanggalSelesai } = req.body; 

  const { data, error } = await supabase
    .from('cucian_sepatukuy') // <--- GANTI DI SINI
    .update({ status: status, tanggal_selesai: tanggalSelesai }) 
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(4404).json({ message: 'Data tidak ditemukan.' });
  
  res.status(200).json({ message: "Status sepatu berhasil diperbarui.", data: data });
});

// 4. DELETE (DELETE /items/:id)
app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('cucian_sepatukuy') // <--- GANTI DI SINI
    .delete()
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Data tidak ditemukan.' });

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