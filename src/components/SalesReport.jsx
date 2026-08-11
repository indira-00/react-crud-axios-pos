import React from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users } from 'lucide-react';

export default function SalesReport() {
  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Laporan Penjualan</h1>
        <p className="text-xs text-slate-400">Ringkasan performa penjualan warung</p>
      </div>

      {/* Ringkasan Ringkas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Omset', val: 'Rp 2.450.000', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Total Transaksi', val: '128', icon: ShoppingCart, color: 'text-blue-600 bg-blue-50' },
          { label: 'Rata-rata Keranjang', val: 'Rp 19.140', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
          { label: 'Pelanggan Baru', val: '14 Orang', icon: Users, color: 'text-amber-600 bg-amber-50' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
                <h3 className="text-lg font-bold text-slate-800">{stat.val}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabel Transaksi */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="font-bold text-sm text-slate-800">Transaksi Terakhir</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                <th className="p-3.5">ID Transaksi</th>
                <th className="p-3.5">Waktu</th>
                <th className="p-3.5">Metode</th>
                <th className="p-3.5">Total</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {[
                { id: 'TRX-9021', time: '10:14 WIB', method: 'Tunai', total: 'Rp 45.000', status: 'Selesai' },
                { id: 'TRX-9020', time: '09:50 WIB', method: 'QRIS', total: 'Rp 28.000', status: 'Selesai' },
                { id: 'TRX-9019', time: '09:12 WIB', method: 'Debit', total: 'Rp 112.000', status: 'Selesai' },
              ].map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-3.5 font-bold text-slate-800">{row.id}</td>
                  <td className="p-3.5">{row.time}</td>
                  <td className="p-3.5">{row.method}</td>
                  <td className="p-3.5 font-bold text-emerald-600">{row.total}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-1 bg-emerald-100/80 text-emerald-700 font-bold rounded-md text-[10px]">
                      {row.status}
                    </span>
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