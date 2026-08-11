import React, { useState } from 'react';
import { Search, Plus, Minus, ShoppingBag, X, Menu } from 'lucide-react';
import CheckoutModal from './CheckoutModal';
import ReceiptModal from './ReceiptModal';

export default function PosSystem() {
  const [products] = useState([
    { id: 1, name: 'Kopi Susu Gula Aren', price: 18000, category: 'Minuman', stock: 43, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300' },
    { id: 2, name: 'Roti Bakar Cokelat', price: 15000, category: 'Makanan', stock: 20, image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?w=300' },
    { id: 3, name: 'Es Americano', price: 14000, category: 'Minuman', stock: 30, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300' },
    { id: 4, name: 'Kentang Goreng Crisp', price: 12000, category: 'Snack', stock: 14, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300' },
  ]);

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  // Menambahkan produk ke keranjang
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((x) => x.id === product.id);
      if (exist) {
        return prevCart.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  // Mengubah kuantitas item
  const updateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleCheckoutSuccess = (paymentInfo) => {
    setLastTransaction({
      items: cart,
      subtotal,
      tax,
      total,
      paymentInfo,
    });
    setIsCheckoutOpen(false);
    setIsReceiptOpen(true);
    setCart([]);
    setIsMobileCartOpen(false);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalItemsCount = cart.reduce((a, b) => a + b.qty, 0);
  const isCartVisible = cart.length > 0;

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 overflow-hidden relative select-none">
      {/* Area Utama Produk */}
      <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-y-auto">
        {/* Header Transaksi */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-slate-800">Area Transaksi Kasir</h1>
            <p className="text-[11px] md:text-xs text-slate-400">Cabang Utama • Shift Pagi</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block px-3 py-1 bg-emerald-100/80 text-emerald-700 text-xs font-bold rounded-full">
              ● Online
            </span>

            {/* Tombol Keranjang Floating di HP saat ada pesanan */}
            {isCartVisible && (
              <button
                onClick={() => setIsMobileCartOpen(true)}
                className="lg:hidden relative p-2.5 bg-emerald-600 text-white rounded-xl shadow-lg active:scale-95 transition"
              >
                <ShoppingBag size={20} />
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {totalItemsCount}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Kategori (Scrollable di HP) */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-2.5 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-800 shadow-sm"
            />
          </div>

          {/* Filter Chips Scroll Horizontal di HP */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {['All', 'Minuman', 'Makanan', 'Snack'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shadow-sm outline-none ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Produk Responsif */}
        <div className={`grid gap-4 md:gap-5 transition-all duration-300 ${
          isCartVisible
            ? 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4'
        }`}>
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => addToCart(p)}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md hover:border-emerald-300 transition duration-200 group active:scale-[0.97] outline-none"
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-28 sm:h-36 w-full object-cover group-hover:scale-105 transition duration-300 pointer-events-none"
              />
              <div className="p-3 md:p-4 space-y-1">
                <h3 className="font-bold text-xs md:text-sm text-slate-800 line-clamp-1">{p.name}</h3>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-emerald-600 font-extrabold text-xs md:text-sm">
                    Rp {p.price.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] md:text-[11px] text-slate-400 font-medium">
                    Stok {p.stock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Backdrop Gelap untuk Layar HP saat Keranjang Dibuka */}
      {isMobileCartOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsMobileCartOpen(false)}
        />
      )}

      {/* Sidebar Pesanan (Mobile: Bottom Sheet / Slide Drawer, Desktop: Samping Smooth) */}
      <div
        className={`fixed lg:sticky top-0 right-0 z-50 lg:z-10 bg-white border-l border-slate-200 flex flex-col justify-between h-full shadow-2xl lg:shadow-xl transition-all duration-300 ease-in-out ${
          // Tampilan Desktop (LG ke atas)
          isCartVisible
            ? 'lg:w-96 lg:p-5 lg:opacity-100 lg:visible'
            : 'lg:w-0 lg:p-0 lg:opacity-0 lg:invisible lg:overflow-hidden'
        } ${
          // Tampilan Mobile/Tablet
          isMobileCartOpen && isCartVisible
            ? 'w-full sm:w-96 inset-y-0 translate-x-0 p-5'
            : 'max-lg:translate-x-full max-lg:w-full sm:max-lg:w-96 max-lg:p-5'
        }`}
      >
        <div className="space-y-4 flex-1 overflow-y-auto">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <ShoppingBag size={18} className="text-emerald-600" /> Pesanan Aktif
              <span className="ml-1 bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-bold">
                {totalItemsCount}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCart([])}
                className="text-xs text-red-500 font-semibold hover:underline outline-none mr-1"
              >
                Kosongkan
              </button>
              
              {/* Tombol Tutup Khusus Mobile */}
              <button
                onClick={() => setIsMobileCartOpen(false)}
                className="lg:hidden p-1.5 hover:bg-slate-100 text-slate-500 rounded-lg transition outline-none"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="space-y-0.5">
                  <p className="font-bold text-xs text-slate-800">{item.name}</p>
                  <p className="text-xs font-bold text-emerald-600">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="p-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 text-slate-600 outline-none"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-xs font-bold text-slate-800 w-4 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="p-1 bg-emerald-600 rounded-lg text-white hover:bg-emerald-700 outline-none"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ringkasan & Tombol Bayar */}
        <div className="border-t border-slate-100 pt-4 space-y-3 bg-white mt-auto">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-800">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Pajak (10%)</span>
              <span className="font-semibold text-slate-800">Rp {tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-100">
              <span>Total</span>
              <span className="text-emerald-600">Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-emerald-600/20 text-sm active:scale-[0.99] outline-none"
          >
            Bayar Sekarang
          </button>
        </div>
      </div>

      {/* Modals */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        totalAmount={total}
        onSuccess={handleCheckoutSuccess}
      />
      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        transactionData={lastTransaction}
      />
    </div>
  );
}