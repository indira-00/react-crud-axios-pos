import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartSidebar({ cart, onUpdateQty, onClearCart, onOpenCheckout, subtotal, tax, grandTotal }) {
  return (
    <aside style={{ 
      width: '380px', 
      backgroundColor: '#ffffff', 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%',
      flexShrink: 0,
      borderLeft: '1px solid #e2e8f0'
    }}>
      
      {/* Header Cart */}
      <div style={{ padding: '18px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: '#ecfdf5', color: '#059669', padding: '10px', borderRadius: '12px' }}>
            <ShoppingBag size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '15px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.02em' }}>Pesanan Aktif</h2>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{cart.reduce((a, c) => a + c.qty, 0)} Items dimasukkan</span>
          </div>
        </div>

        {cart.length > 0 && (
          <button
            onClick={onClearCart}
            style={{ 
              color: '#ef4444', 
              border: 'none', 
              background: '#fef2f2', 
              padding: '6px 12px', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '4px', 
              fontSize: '12px', 
              fontWeight: '700' 
            }}
          >
            <Trash2 size={14} /> Hapus All
          </button>
        )}
      </div>

      {/* Item List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '40%' }}>
            <div style={{ 
              background: '#ecfdf5', 
              width: '64px', 
              height: '64px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 16px auto',
              border: '2px dashed #a7f3d0'
            }}>
              <ShoppingBag size={28} color="#059669" />
            </div>
            <h4 style={{ margin: '0 0 6px 0', color: '#0f172a', fontSize: '15px', fontWeight: '700' }}>Keranjang Masih Kosong</h4>
            <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b', fontWeight: '500' }}>Pilih produk di katalog untuk ditambahkan</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} style={{ 
              display: 'flex', 
              justify: 'space-between', 
              alignItems: 'center', 
              marginBottom: '12px', 
              backgroundColor: '#f8fafc', 
              padding: '12px 16px', 
              borderRadius: '12px',
              border: '1px solid #f1f5f9'
            }}>
              <div style={{ flex: 1, marginRight: '12px' }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '13.5px', fontWeight: '700', color: '#0f172a', letterSpacing: '-0.01em' }}>{item.name}</h4>
                <span style={{ fontSize: '13px', color: '#059669', fontWeight: '800' }}>
                  Rp {(item.sellingPrice * item.qty).toLocaleString('id-ID')}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '3px 6px' }}>
                <button
                  onClick={() => onUpdateQty(item.id, -1)}
                  style={{ width: '24px', height: '24px', borderRadius: '6px', border: 'none', background: '#f1f5f9', color: '#0f172a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Minus size={12} />
                </button>
                <span style={{ fontWeight: '800', fontSize: '13px', minWidth: '20px', textAlign: 'center', color: '#0f172a' }}>{item.qty}</span>
                <button
                  onClick={() => onUpdateQty(item.id, 1)}
                  style={{ width: '24px', height: '24px', borderRadius: '6px', border: 'none', background: '#059669', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bill Footer */}
      <div style={{ padding: '20px 24px', borderTop: '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: '#64748b', fontWeight: '500' }}>
          <span>Subtotal</span>
          <span style={{ fontWeight: '700', color: '#0f172a' }}>Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '13px', color: '#64748b', fontWeight: '500' }}>
          <span>Pajak Resto (10%)</span>
          <span style={{ fontWeight: '700', color: '#0f172a' }}>Rp {tax.toLocaleString('id-ID')}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'baseline', paddingTop: '12px', borderTop: '1px dashed #e2e8f0' }}>
          <span style={{ fontSize: '14px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.01em' }}>Total Tagihan</span>
          <span style={{ fontSize: '22px', fontWeight: '800', color: '#059669', letterSpacing: '-0.03em' }}>
            Rp {grandTotal.toLocaleString('id-ID')}
          </span>
        </div>

        <button
          disabled={cart.length === 0}
          onClick={onOpenCheckout}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: cart.length === 0 ? '#cbd5e1' : '#059669',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            fontWeight: '800',
            fontSize: '14.5px',
            cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: cart.length === 0 ? 'none' : '0 4px 14px rgba(5, 150, 105, 0.35)',
            transition: 'all 0.15s ease'
          }}
        >
          Bayar Sekarang <ArrowRight size={18} />
        </button>
      </div>

    </aside>
  );
}