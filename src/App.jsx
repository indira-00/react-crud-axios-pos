import React, { useState } from 'react';
import { 
  Store, 
  BarChart3, 
  Package, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  FileText // 1. Tambah ikon ini
} from 'lucide-react';

import PosSystem from './components/PosSystem';
import SalesReport from './components/SalesReport';
import InventoryManager from './components/InventoryManager';
import CustomerManager from './components/CustomerManager';
import SettingsManager from './components/SettingsManager';
import PaginationApp from './components/PaginationApp'; // 2. Import komponen baru

export default function App() {
  const [activeTab, setActiveTab] = useState('kasir');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'kasir', label: 'Kasir / POS', icon: Store },
    { id: 'laporan', label: 'Laporan Penjualan', icon: BarChart3 },
    { id: 'stok', label: 'Kelola Stok', icon: Package },
    { id: 'pelanggan', label: 'Pelanggan', icon: Users },
    { id: 'paginasi', label: 'Modul Paginasi', icon: FileText }, // 3. Tambahkan ke Menu Navigasi
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden relative font-sans">
      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Navigation Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#034D35] text-white p-5 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-in-out select-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-emerald-800/60 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
                <Store className="text-emerald-300" size={24} />
              </div>
              <div>
                <h2 className="font-extrabold text-base tracking-wide text-white">POS Warung</h2>
                <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-900/80 px-2 py-0.5 rounded-full border border-emerald-700/50">
                  v2.4 • Enterprise
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-1.5 hover:bg-emerald-800/60 rounded-xl transition text-emerald-200 outline-none"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 outline-none ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-sm'
                      : 'text-emerald-100/70 hover:bg-emerald-800/40 hover:text-white'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-emerald-300' : 'text-emerald-200/60'} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-emerald-800/60 pt-4">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-300 hover:bg-red-500/10 transition outline-none">
            <LogOut size={18} />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-14 bg-white border-b border-slate-200/80 px-4 flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-700 transition outline-none active:scale-95"
            title="Buka Menu Navigation"
          >
            <Menu size={22} />
          </button>
          <span className="font-bold text-sm text-slate-700">
            {navItems.find((item) => item.id === activeTab)?.label}
          </span>
        </header>

        <main className="flex-1 h-[calc(100vh-56px)] overflow-hidden relative">
          {activeTab === 'kasir' && <PosSystem />}
          {activeTab === 'laporan' && <SalesReport />}
          {activeTab === 'stok' && <InventoryManager />}
          {activeTab === 'pelanggan' && <CustomerManager />}
          {activeTab === 'paginasi' && <PaginationApp />} {/* 4. Render Komponen di sini */}
          {activeTab === 'pengaturan' && <SettingsManager />}
        </main>
      </div>
    </div>
  );
}