import React from 'react';
import { Package, Plus, AlertTriangle } from 'lucide-react';

export default function InventoryManager() {
  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Kelola Stok Produk</h1>
          <p className="text-xs text-slate-400">Pantau ketersediaan barang dan bahan</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-sm outline-none">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                <th className="p-3.5">Produk</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Harga Beli</th>
                <th className="p-3.5">Harga Jual</th>
                <th className="p-3.5">Sisa Stok</th>
                <th className="p-3.5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {[
                { name: 'Kopi Susu Gula Aren', cat: 'Minuman', buy: 'Rp 8.000', sell: 'Rp 18.000', stock: 43 },
                { name: 'Roti Bakar Cokelat', cat: 'Makanan', buy: 'Rp 6.000', sell: 'Rp 15.000', stock: 20 },
                { name: 'Kentang Goreng Crisp', cat: 'Snack', buy: 'Rp 5.000', sell: 'Rp 12.000', stock: 4 },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition">
                  <td className="p-3.5 font-bold text-slate-800">{item.name}</td>
                  <td className="p-3.5">{item.cat}</td>
                  <td className="p-3.5">{item.buy}</td>
                  <td className="p-3.5 font-bold text-emerald-600">{item.sell}</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-1 font-bold rounded-md text-[10px] ${
                      item.stock <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.stock} Unit
                    </span>
                  </td>
                  <td className="p-3.5">
                    <button className="text-xs font-bold text-emerald-600 hover:underline outline-none">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}