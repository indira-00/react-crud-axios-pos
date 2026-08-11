import React from 'react';
import { Store, Printer, Bell } from 'lucide-react';

export default function SettingsManager() {
  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Pengaturan Sistem</h1>
        <p className="text-xs text-slate-400">Konfigurasi toko dan struk pembayaran</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3">Profil Toko</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-600">Nama Toko</label>
            <input type="text" defaultValue="POS Warung" className="w-full mt-1 p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 bg-white" />
          </div>
          <div>
            <label className="font-semibold text-slate-600">Nomor Telepon</label>
            <input type="text" defaultValue="0812-3456-7890" className="w-full mt-1 p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 bg-white" />
          </div>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition outline-none">
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}