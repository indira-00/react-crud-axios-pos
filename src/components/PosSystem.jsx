import React, { useState } from 'react';

export default function PosManager() {
  // STATE DAFTAR MENU
  const [products, setProducts] = useState([
    { id: 1, name: 'Kopi Susu Gula Aren', price: 18000, category: 'Minuman', stock: 43 },
    { id: 2, name: 'Es Americano', price: 14000, category: 'Minuman', stock: 30 },
    { id: 3, name: 'Nasi Goreng Spesial', price: 25000, category: 'Makanan', stock: 15 },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Minuman',
    stock: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // TAMBAH MENU BARU (LANGSUNG TAMPIL DI POSISI PERTAMA)
  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.stock) {
      alert('Isi Nama, Harga, dan Stok!');
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
    };

    // Sisipkan ke urutan paling atas
    setProducts((prev) => [newProduct, ...prev]);

    // Reset Form
    setFormData({ name: '', price: '', category: 'Minuman', stock: '' });
    setShowAddForm(false);
  };

  // Filter Menu Berdasarkan Kategori & Pencarian
  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Area Transaksi Kasir</h1>
          <p className="text-xs text-slate-400">
            Total {products.length} Menu Tersedia • Cabang Utama
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer"
          >
            {showAddForm ? 'Tutup Form' : '+ Tambah Menu Baru'}
          </button>
          <button className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm">
            <span>Pesanan Aktif</span>
            <span className="bg-white text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
              0
            </span>
          </button>
        </div>
      </div>

      {/* FORM TAMBAH MENU TANPA INPUT GAMBAR */}
      {showAddForm && (
        <div className="mb-6 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h2 className="text-sm font-bold text-slate-800 mb-3">Form Tambah Menu Baru</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nama Menu"
              className="px-3 py-2 bg-slate-50 border rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Harga (Rp)"
              className="px-3 py-2 bg-slate-50 border rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="px-3 py-2 bg-slate-50 border rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Minuman">Minuman</option>
              <option value="Makanan">Makanan</option>
              <option value="Snack">Snack</option>
              <option value="Dessert">Dessert</option>
            </select>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Stok"
              className="px-3 py-2 bg-slate-50 border rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <div className="md:col-span-4 pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Simpan & Tambah ke Menu
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PENCARIAN & FILTER KATEGORI */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-3 mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari menu..."
          className="w-full md:w-96 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
        />

        <div className="flex flex-wrap gap-1.5">
          {['All', 'Minuman', 'Makanan', 'Snack', 'Dessert'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* TAMPILAN KARTU MENU BIASA (TANPA GAMBAR) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">
                  {item.category}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">
                  Stok {item.stock}
                </span>
              </div>
              <h3 className="font-bold text-xs text-slate-800 mb-2">{item.name}</h3>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
              <span className="font-extrabold text-sm text-emerald-600">
                Rp {item.price.toLocaleString('id-ID')}
              </span>
              <button className="px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg transition">
                + Pilih
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}