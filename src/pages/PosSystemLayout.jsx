import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import CartSidebar from '../components/CartSidebar';
import CheckoutModal from '../components/CheckoutModal';
import ReceiptModal from '../components/ReceiptModal';

export default function PosSystemLayout() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashGiven, setCashGiven] = useState('');
  const [activeReceipt, setActiveReceipt] = useState(null);

  const searchInputRef = useRef(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('products_v2')) || [
      { id: '1', sku: '8991001', name: 'Kopi Susu Gula Aren', category: 'Minuman', costPrice: 8000, sellingPrice: 18000, stock: 45, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&auto=format&fit=crop&q=80' },
      { id: '2', sku: '8991002', name: 'Roti Bakar Cokelat', category: 'Makanan', costPrice: 7000, sellingPrice: 15000, stock: 20, image: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?w=300&auto=format&fit=crop&q=80' },
      { id: '3', sku: '8991003', name: 'Es Americano', category: 'Minuman', costPrice: 5000, sellingPrice: 14000, stock: 30, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300&auto=format&fit=crop&q=80' },
      { id: '4', sku: '8991004', name: 'Kentang Goreng Crisp', category: 'Snack', costPrice: 6000, sellingPrice: 12000, stock: 15, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&auto=format&fit=crop&q=80' },
    ];
    setProducts(savedProducts);
  }, []);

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

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      const matched = products.find((p) => p.sku.toLowerCase() === searchQuery.toLowerCase());
      if (matched) {
        addToCart(matched);
        setSearchQuery('');
      }
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.sellingPrice * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + tax;
  const changeAmount = cashGiven ? Number(cashGiven) - grandTotal : 0;

  const handleProcessPayment = () => {
    if (paymentMethod === 'cash' && Number(cashGiven) < grandTotal) {
      return alert('Nominal pembayaran tunai masih kurang!');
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
    <div style={{ display: 'flex', height: '100%', width: '100%' }}>
      
      {/* Printable Receipt CSS */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-receipt, #printable-receipt * { visibility: visible; }
          #printable-receipt { position: absolute; left: 0; top: 0; width: 80mm; font-size: 12px; }
        }
      `}</style>

      {/* Catalog & Search Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, borderRight: '1px solid #e2e8f0', backgroundColor: '#f4f7f5' }}>
        
        {/* Top Control Bar */}
        <div style={{ padding: '16px 24px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'center' }}>
          
          {/* Search Input */}
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#059669' }} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Cari menu atau scan barcode (Tekan Enter)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              style={{
                width: '100%',
                padding: '10px 16px 10px 42px',
                borderRadius: '10px',
                border: '1px solid #a7f3d0',
                outline: 'none',
                fontSize: '13px',
                backgroundColor: '#f0fdf4',
                fontWeight: '500',
                color: '#064e3b'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? '#059669' : '#e2e8f0',
                  backgroundColor: selectedCategory === cat ? '#ecfdf5' : '#ffffff',
                  color: selectedCategory === cat ? '#047857' : '#64748b',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat === 'All' ? 'Semua' : cat}
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        <div style={{ 
          flex: 1, 
          padding: '24px', 
          overflowY: 'auto', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', 
          gap: '16px', 
          alignContent: 'start' 
        }}>
          {filteredProducts.map((p) => {
            const isOutOfStock = p.stock <= 0;
            return (
              <div
                key={p.id}
                onClick={() => addToCart(p)}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                  cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                  opacity: isOutOfStock ? 0.5 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                }}
                onMouseEnter={(e) => {
                  if (!isOutOfStock) {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 20px -5px rgba(5, 150, 105, 0.12)';
                    e.currentTarget.style.borderColor = '#a7f3d0';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.02)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                {/* Product Thumbnail */}
                <div style={{ height: '130px', position: 'relative', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                  <span style={{ 
                    position: 'absolute', 
                    top: '8px', 
                    left: '8px', 
                    backgroundColor: 'rgba(255,255,255,0.92)', 
                    backdropFilter: 'blur(4px)',
                    color: '#064e3b', 
                    fontSize: '10px', 
                    fontWeight: '700', 
                    padding: '3px 8px', 
                    borderRadius: '6px' 
                  }}>
                    {p.category}
                  </span>
                </div>

                {/* Details */}
                <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '500' }}>SKU: {p.sku}</span>
                    <h3 style={{ margin: '2px 0 10px 0', fontSize: '14px', fontWeight: '600', color: '#0f172a', lineHeight: '1.3' }}>
                      {p.name}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#059669' }}>
                      Rp {p.sellingPrice.toLocaleString('id-ID')}
                    </div>
                    <div style={{ 
                      fontSize: '11px', 
                      fontWeight: '600', 
                      color: isOutOfStock ? '#ef4444' : p.stock < 5 ? '#f59e0b' : '#64748b' 
                    }}>
                      {isOutOfStock ? 'Habis' : `Stok ${p.stock}`}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        cart={cart}
        onUpdateQty={updateQty}
        onClearCart={() => setCart([])}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        subtotal={subtotal}
        tax={tax}
        grandTotal={grandTotal}
      />

      {/* Modals */}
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