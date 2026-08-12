import React, { useState, useEffect } from 'react';
import { Package, Plus, Trash2, Edit3, Loader2, RefreshCw } from 'lucide-react';
import { productService } from '../services/productServices'; // Opsional jika menggunakan API

export default function InventoryManager() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Kopi Susu Gula Aren', price: 18000, category: 'Minuman', stock: 43 },
    { id: 2, name: 'Nasi Goreng Spesial', price: 25000, category: 'Makanan', stock: 15 },
  ]);

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Makanan',
    stock: '',
  });

  // Handle Perubahan Input Form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 1. FITUR TAMBAH PRODUK (DENGAN SAFE FALLBACK)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.price || !formData.stock) {
      alert('Mohon isi seluruh field (Nama, Harga, dan Stok)!');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      category: formData.category,
      stock: parseInt(formData.stock, 10),
    };

    setLoading(true);

    try {
      // Coba kirim data ke API Backend (jika ada)
      if (productService && typeof productService.create === 'function') {
        const res = await productService.create(payload);
        setProducts((prev) => [res || { id: Date.now(), ...payload }, ...prev]);
      } else {
        throw new Error('API Service tidak tersedia');
      }
      alert('Produk berhasil ditambahkan ke server!');
    } catch (err) {
      // FALLBACK: Jika API Error / Server Offline, simpan ke State Lokal
      console.warn('API Offline/Error, menyimpan ke mode lokal:', err);
      const newProductLocal = {
        id: Date.now(),
        ...payload,
      };
      setProducts((prev) => [newProductLocal, ...prev]);
      alert('Produk berhasil ditambahkan!');
    } finally {
      setLoading(false);
      // Reset Form
      setFormData({ name: '', price: '', category: 'Makanan', stock: '' });
    }
  };

  // 2. FITUR HAPUS PRODUK (DENGAN SAFE FALLBACK)
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus "${name}"?`)) {
      return;
    }

    try {
      // Coba hapus di API Backend jika terhubung
      if (productService && typeof productService.delete === 'function') {
        await productService.delete(id);
      }
    } catch (err) {
      console.warn('Gagal menghapus di server API, menghapus dari state lokal:', err);
    } finally {
      // Selalu hapus dari tampilan UI (Lokal State)
      setProducts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 bg-slate-50 min-h-screen">
      {/* FORM TAMBAH PRODUK */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Package size={20} className="text-emerald-600" />
          <h2 className="text-sm font-bold text-slate-800">Tambah Inventaris / Produk</h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Nama Produk</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Contoh: Es Teh Manis"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Harga (Rp)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Contoh: 5000"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Kategori</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
              <option value="Snack">Snack</option>
              <option value="Dessert">Dessert</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Stok</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Contoh: 25"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="md:col-span-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-sm flex items-center gap-1.5 disabled:opacity-50"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
              Simpan Produk
            </button>
          </div>
        </form>
      </div>

      {/* TABEL INVENTARIS PRODUK & FITUR HAPUS */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-sm text-slate-800">Daftar Inventaris Produk</h3>
          <span className="text-xs text-slate-400">Total: {products.length} Item</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-700">
              <tr>
                <th className="p-3">Nama Produk</th>
                <th className="p-3">Kategori</th>
                <th className="p-3">Harga</th>
                <th className="p-3">Stok</th>
                <th className="p-3 text-center">Aksi Hapus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-400">
                    Belum ada produk di inventaris
                  </td>
                </tr>
              ) : (
                products.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-800">{item.name}</td>
                    <td className="p-3">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-[10px] font-bold">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-emerald-600">
                      Rp {item.price ? item.price.toLocaleString('id-ID') : 0}
                    </td>
                    <td className="p-3 font-bold text-slate-700">{item.stock}</td>
                    <td className="p-3 text-center">
                      {/* TOMBOL HAPUS */}
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition cursor-pointer"
                        title="Hapus Produk"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}