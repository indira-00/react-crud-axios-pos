import React from 'react';
import { Users, UserPlus } from 'lucide-react';

export default function CustomerManager() {
  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Data Pelanggan</h1>
          <p className="text-xs text-slate-400">Kelola informasi member dan loyalty point</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-sm outline-none">
          <UserPlus size={16} /> Pelanggan Baru
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                <th className="p-3.5">Nama</th>
                <th className="p-3.5">No. Telepon</th>
                <th className="p-3.5">Poin</th>
                <th className="p-3.5">Total Belanja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {[
                { name: 'Budi Santoso', phone: '081234567890', point: '120 Poin', total: 'Rp 450.000' },
                { name: 'Siti Aminah', phone: '085712345678', point: '85 Poin', total: 'Rp 320.000' },
              ].map((c, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition">
                  <td className="p-3.5 font-bold text-slate-800">{c.name}</td>
                  <td className="p-3.5">{c.phone}</td>
                  <td className="p-3.5 font-bold text-amber-600">{c.point}</td>
                  <td className="p-3.5 font-bold text-emerald-600">{c.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}