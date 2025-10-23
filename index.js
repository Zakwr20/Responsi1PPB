import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import 'dotenv/config'; 

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); 

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// === RUTE API (CRUD) ===

// 1. CREATE (POST /items)
app.post('/items', async (req, res) => {
  const { nama_pelanggan, nama_sepatu, status } = req.body;
  if (!nama_pelanggan || !nama_sepatu) {
    return res.status(400).json({ message: 'Nama pelanggan dan nama sepatu wajib diisi.' });
  }
  const { data, error } = await supabase
    .from('cucian_sepatu')
    .insert([{ nama_pelanggan, nama_sepatu, status: status || 'Diterima' }])
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// 2. READ (GET /items) - Mendukung filter status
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

// 3. READ (GET /items/:id) - Detail
app.get('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('cucian_sepatu')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Item tidak ditemukan.' });
  res.status(200).json(data);
});

// 4. UPDATE (PATCH /items/:id)
app.patch('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { nama_pelanggan, nama_sepatu, status } = req.body;
  const { data, error } = await supabase
    .from('cucian_sepatu')
    .update({ nama_pelanggan, nama_sepatu, status })
    .eq('id', id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Item tidak ditemukan.' });
  res.status(200).json(data);
});

// 5. DELETE (DELETE /items/:id)
app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('cucian_sepatu')
    .delete()
    .eq('id', id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ message: 'Item tidak ditemukan.' });
  res.status(200).json({ message: 'Item berhasil dihapus', item: data });
});

// Rute root
app.get('/', (req, res) => {
  res.send('API Layanan Cuci Sepatu berjalan...');
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

export default app;