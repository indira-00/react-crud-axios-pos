import { useState, useEffect, useRef } from 'react';
import { 
  Store, LayoutGrid, BarChart3, Package, Users, Settings, 
  LogOut, Bell, Wifi, Search, ShoppingBag, Trash2, Plus, Minus, ArrowRight 
} from 'lucide-react';

import CheckoutModal from '../components/CheckoutModal';
import ReceiptModal from '../components/ReceiptModal';
import InventoryManager from '../components/InventoryManager';
import CustomerManager from '../components/CustomerManager';
import SettingsManager from '../components/SettingsManager';
import SalesReport from '../components/SalesReport';

export default function PosMainPage() {
  const [activeTab, setActiveTab] = useState('pos');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState('Pelanggan Umum');

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashGiven, setCashGiven] = useState('');
  const [activeReceipt, setActiveReceipt] = useState(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('products_v2')) || [
      { id: '1', sku: '8991001', name: 'Kopi Susu Gula Aren', category: 'Minuman', costPrice: 8000, sellingPrice: 18000, stock: 45, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&auto=format&fit=crop&q=80' },
      { id: '2', sku: '8991002', name: 'Roti Bakar Cokelat', category: 'Makanan', costPrice: 7000, sellingPrice: 15000, stock: 20, image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?w=300&auto=format&fit=crop&q=80' },
      { id: '3', sku: '8991003', name: 'Es Americano Fresh', category: 'Minuman', costPrice: 5000, sellingPrice: 14000, stock: 30, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300&auto=format&fit=crop&q=80' },
      { id: '4', sku: '8991004', name: 'Kentang Goreng Crisp', category: 'Snack', costPrice: 6000, sellingPrice: 12000, stock: 15, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&auto=format&fit=crop&q=80' },
    ];
    setProducts(savedProducts);
  }, []);

  // Cart operations
  const addToCart = (product) => {
    if (product.stock <= 0) return;
    const existingIndex = cart.findIndex((item) => item.id === product.id);

    if (existingIndex !== -1) {
      if (cart[existingIndex].qty + 1 > product.stock) return;
      const updated = [...cart];
      updated[existingIndex].qty += 1;
      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const product = products.find((p) => p.id === id);
            const newQty = item.qty + delta;
            if (newQty > product.stock) return item;
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.sellingPrice * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + tax;
  const changeAmount = cashGiven ? Number(cashGiven) - grandTotal : 0;

  const handleProcessPayment = () => {
    if (paymentMethod === 'cash' && Number(cashGiven) < grandTotal) {
      return alert('Uang tunai yang dimasukkan kurang!');
    }

    const updatedProducts = products.map((p) => {
      const inCart = cart.find((item) => item.id === p.id);
      return inCart ? { ...p, stock: p.stock - inCart.qty } : p;
    });

    setProducts(updatedProducts);
    localStorage.setItem('products_v2', JSON.stringify(updatedProducts));

    const newTransaction = {
      id: 'TRX-' + Date.now().toString().slice(-6),
      date: new Date().toLocaleString('id-ID'),
      customer: selectedCustomer,
      items: cart,
      subtotal,
      tax,
      grandTotal,
      paymentMethod,
      cashGiven: paymentMethod === 'cash' ? Number(cashGiven) : grandTotal,
      change: paymentMethod === 'cash' ? changeAmount : 0,
    };

    const savedHistory = JSON.parse(localStorage.getItem('sales_history')) || [];
    savedHistory.unshift(newTransaction);
    localStorage.setItem('sales_history', JSON.stringify(savedHistory));

    setActiveReceipt(newTransaction);
    setIsCheckoutOpen(false);
    setCart([]);
    setCashGiven('');
  };

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filteredProducts = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.includes(searchQuery);
    return matchCat && matchSearch;
  });

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* 1. SIDEBAR NAVIGATION */}
      <aside style={{
        width: '250px', backgroundColor: '#064e3b', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '24px 16px', borderRight: '1px solid #047857', flexShrink: 0
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #34d399 0%, #059669 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Store size={22} color="#ffffff" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#ffffff' }}>POS Warung</h1>
              <span style={{ fontSize: '11px', color: '#a7f3d0', fontWeight: '600' }}>v2.4 • Enterprise</span>
            </div>
          </div>

          <nav style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[
              { id: 'pos', label: 'Kasir / POS', icon: LayoutGrid },
              { id: 'report', label: 'Laporan Penjualan', icon: BarChart3 },
              { id: 'inventory', label: 'Kelola Stok', icon: Package },
              { id: 'customers', label: 'Pelanggan', icon: Users },
              { id: 'settings', label: 'Pengaturan', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px',
                    borderRadius: '10px', border: 'none', background: active ? '#059669' : 'transparent',
                    color: active ? '#ffffff' : '#a7f3d0', fontWeight: active ? '700' : '600', fontSize: '13.5px',
                    cursor: 'pointer', transition: 'all 0.15s ease'
                  }}
                >
                  <Icon size={18} /> {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
          <LogOut size={18} /> Keluar Sistem
        </button>
      </aside>

      {/* 2. MAIN AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* TOP NAVBAR */}
        <header style={{ height: '64px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', flexShrink: 0 }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
              {activeTab === 'pos' && 'Area Transaksi Kasir'}
              {activeTab === 'report' && 'Laporan Penjualan & Performa'}
              {activeTab === 'inventory' && 'Manajemen Stok & Produk'}
              {activeTab === 'customers' && 'Database Pelanggan'}
              {activeTab === 'settings' && 'Konfigurasi Sistem'}
            </h2>
            <span style={{ fontSize: '12px', color: '#64748b' }}>Cabang Utama • Shift Pagi</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#ecfdf5', padding: '6px 14px', borderRadius: '20px', border: '1px solid #a7f3d0' }}>
              <Wifi size={14} color="#059669" />
              <span style={{ fontSize: '12px', color: '#047857', fontWeight: '700' }}>Online</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '16px', borderLeft: '1px solid #e2e8f0' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#059669', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>
                B
              </div>
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Budi Kasir</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Kasir Utama</div>
              </div>
            </div>
          </div>
        </header>

        {/* WORKSPACE VIEW SWITCHER */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          
          {activeTab === 'pos' && (
            <div style={{ display: 'flex', height: '100%', width: '100%' }}>
              
              {/* Product Catalog Area */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid #e2e8f0' }}>
                
                {/* Search & Categories Header */}
                <div style={{ padding: '16px 24px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#059669' }} />
                    <input
                      type="text"
                      placeholder="Cari produk atau scan SKU..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ width: '100%', padding: '10px 16px 10px 42px', borderRadius: '10px', border: '1px solid #a7f3d0', backgroundColor: '#f0fdf4', outline: 'none', fontWeight: '500' }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          padding: '8px 16px', borderRadius: '10px', border: '1px solid',
                          borderColor: selectedCategory === cat ? '#059669' : '#e2e8f0',
                          backgroundColor: selectedCategory === cat ? '#ecfdf5' : '#ffffff',
                          color: selectedCategory === cat ? '#047857' : '#64748b',
                          fontWeight: '700', fontSize: '13px', cursor: 'pointer'
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Catalog Grid */}
                <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', alignContent: 'start' }}>
                  {filteredProducts.map((p) => {
                    const isOutOfStock = p.stock <= 0;
                    return (
                      <div
                        key={p.id}
                        onClick={() => addToCart(p)}
                        style={{
                          backgroundColor: '#ffffff', borderRadius: '14px', overflow: 'hidden', border: '1px solid #e2e8f0',
                          cursor: isOutOfStock ? 'not-allowed' : 'pointer', opacity: isOutOfStock ? 0.5 : 1, display: 'flex', flexDirection: 'column'
                        }}
                      >
                        <div style={{ height: '120px', backgroundColor: '#f1f5f9' }}>
                          <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                          <div>
                            <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '700' }}>SKU: {p.sku}</span>
                            <h4 style={{ margin: '2px 0 8px 0', fontSize: '13.5px', fontWeight: '700' }}>{p.name}</h4>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '14px', fontWeight: '800', color: '#059669' }}>Rp {p.sellingPrice.toLocaleString('id-ID')}</span>
                            <span style={{ fontSize: '11px', color: isOutOfStock ? '#ef4444' : '#64748b', fontWeight: '600' }}>
                              {isOutOfStock ? 'Habis' : `Stok ${p.stock}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cart Drawer Right */}
              <aside style={{ width: '360px', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', height: '100%', flexShrink: 0 }}>
                <div style={{ padding: '18px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShoppingBag size={20} color="#059669" />
                    <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '800' }}>Pesanan Aktif</h3>
                  </div>
                  {cart.length > 0 && (
                    <button onClick={() => setCart([])} style={{ border: 'none', background: '#fef2f2', color: '#ef4444', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '700' }}>
                      Kosongkan
                    </button>
                  )}
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '40%' }}>
                      <ShoppingBag size={36} style={{ margin: '0 auto 8px auto', opacity: 0.5 }} />
                      <p>Keranjang kosong</p>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '10px' }}>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13px' }}>{item.name}</div>
                          <div style={{ fontSize: '12px', color: '#059669', fontWeight: '700' }}>Rp {(item.sellingPrice * item.qty).toLocaleString('id-ID')}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button onClick={() => updateQty(item.id, -1)} style={{ border: 'none', background: '#e2e8f0', borderRadius: '4px', width: '24px', height: '24px', cursor: 'pointer' }}>-</button>
                          <span style={{ fontWeight: '700' }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} style={{ border: 'none', background: '#059669', color: '#fff', borderRadius: '4px', width: '24px', height: '24px', cursor: 'pointer' }}>+</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div style={{ padding: '20px', borderTop: '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                    <span>Subtotal</span>
                    <span style={{ fontWeight: '700' }}>Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '13px' }}>
                    <span>Pajak (10%)</span>
                    <span style={{ fontWeight: '700' }}>Rp {tax.toLocaleString('id-ID')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingTop: '10px', borderTop: '1px dashed #cbd5e1' }}>
                    <span style={{ fontWeight: '800' }}>Total</span>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: '#059669' }}>Rp {grandTotal.toLocaleString('id-ID')}</span>
                  </div>
                  <button
                    disabled={cart.length === 0}
                    onClick={() => setIsCheckoutOpen(true)}
                    style={{
                      width: '100%', padding: '14px', backgroundColor: cart.length === 0 ? '#cbd5e1' : '#059669',
                      color: '#ffffff', border: 'none', borderRadius: '10px', fontWeight: '800', fontSize: '14px', cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    Bayar Sekarang
                  </button>
                </div>
              </aside>

            </div>
          )}

          {activeTab === 'report' && <SalesReport />}
          {activeTab === 'inventory' && <InventoryManager products={products} setProducts={setProducts} />}
          {activeTab === 'customers' && <CustomerManager />}
          {activeTab === 'settings' && <SettingsManager />}

        </div>

        {/* FOOTER */}
        <footer style={{ height: '36px', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', fontSize: '11px', color: '#64748b', flexShrink: 0 }}>
          <div>© 2026 POS Warung System • Enterprise Edition</div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Printer: <strong style={{ color: '#059669' }}>80mm Thermal Ready</strong></span>
          </div>
        </footer>

      </div>

      {/* MODALS */}
      {isCheckoutOpen && (
        <CheckoutModal
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          cashGiven={cashGiven}
          setCashGiven={setCashGiven}
          grandTotal={grandTotal}
          changeAmount={changeAmount}
          onClose={() => setIsCheckoutOpen(false)}
          onProcess={handleProcessPayment}
        />
      )}

      {activeReceipt && (
        <ReceiptModal
          receipt={activeReceipt}
          onClose={() => setActiveReceipt(null)}
        />
      )}

    </div>
  );
}