import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, X, Printer, CheckCircle2, Banknote, QrCode, CreditCard } from 'lucide-react';

export default function CartSidebar({ cartItems, setCartItems, onClearCart, onClose }) {
  const [paymentMethod, setPaymentMethod] = useState('Tunai'); // 'Tunai' | 'QRIS' | 'Kartu'
  const [cashAmount, setCashAmount] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const numericCash = parseFloat(cashAmount) || 0;
  const change = numericCash - total;

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleCheckout = () => {
    const transactionData = {
      orderId: 'TRX-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleString('id-ID'),
      items: [...cartItems],
      subtotal,
      tax,
      total,
      paymentMethod,
      payAmount: paymentMethod === 'Tunai' ? numericCash : total,
      changeAmount: paymentMethod === 'Tunai' ? (change > 0 ? change : 0) : 0,
    };
    setLastTransaction(transactionData);
    setShowReceipt(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleFinish = () => {
    setShowReceipt(false);
    setCashAmount('');
    onClearCart();
    onClose();
  };

  const isCheckoutDisabled =
    cartItems.length === 0 || (paymentMethod === 'Tunai' && numericCash < total);

  return (
    <>
      {/* CSS PRINT QUERY */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-receipt, #printable-receipt * {
            visibility: visible;
          }
          #printable-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto !important;
            overflow: visible !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="h-[620px] flex flex-col justify-between bg-white overflow-hidden relative">
        {/* HEADER PESANAN AKTIF */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
              <ShoppingBag size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Pesanan Aktif</h3>
              <p className="text-[10px] text-slate-400">Daftar item belanjaan saat ini</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-red-500 font-bold hover:underline px-2 cursor-pointer"
              >
                Kosongkan
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-200/60 rounded-xl text-slate-500 transition outline-none cursor-pointer"
              title="Tutup"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* ITEM BELANJAAN */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 min-h-0">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 text-xs gap-2">
              <ShoppingBag size={36} className="text-slate-300" />
              <span>Belum ada pesanan terpilih</span>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="p-2.5 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-800">{item.name}</h4>
                  <p className="text-xs text-emerald-600 font-extrabold mt-0.5">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-slate-200 shadow-xs">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="p-1 text-slate-500 hover:text-red-500 transition active:scale-90 cursor-pointer"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-xs font-extrabold text-slate-700 min-w-[16px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="p-1 text-slate-500 hover:text-emerald-600 transition active:scale-90 cursor-pointer"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PEMBAYARAN & FOOTER */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/50 shrink-0 space-y-3">
          {/* OPSI METODE PEMBAYARAN */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
              Metode Pembayaran
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'Tunai', icon: Banknote },
                { id: 'QRIS', icon: QrCode },
                { id: 'Kartu', icon: CreditCard },
              ].map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setPaymentMethod(id)}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl border text-xs font-bold transition cursor-pointer gap-1 ${
                    paymentMethod === id
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-[10px]">{id}</span>
                </button>
              ))}
            </div>
          </div>

          {/* INPUT UANG DITERIMA & NOMINAL CEPAT (Hanya Tampil Jika Pembayaran Tunai) */}
          {paymentMethod === 'Tunai' && (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Uang Diterima</span>
                {numericCash >= total && (
                  <span className="text-[11px] font-bold text-emerald-600">
                    Kembali: Rp {change.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
              <input
                type="number"
                placeholder="Masukkan nominal Rp..."
                value={cashAmount}
                onChange={(e) => setCashAmount(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {/* Tombol Nominal Cepat */}
              <div className="flex gap-1">
                <button
                  onClick={() => setCashAmount(total.toString())}
                  className="flex-1 py-1 bg-slate-200 hover:bg-slate-300 rounded-lg text-[10px] font-bold text-slate-700 transition"
                >
                  Uang Pas
                </button>
                {[20000, 50000, 100000].map((nominal) => (
                  <button
                    key={nominal}
                    onClick={() => setCashAmount(nominal.toString())}
                    className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10px] font-semibold text-slate-600 transition"
                  >
                    {nominal / 1000}k
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* RINCIAN SUB-TOTAL & TOTAL */}
          <div className="space-y-1 text-xs border-t border-slate-200 pt-2">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-700">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Pajak (10%)</span>
              <span className="font-semibold text-slate-700">Rp {tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-slate-800 pt-1 border-t border-slate-200">
              <span>Total Bayar</span>
              <span className="text-emerald-600">Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>

          {/* TOMBOL PROSES BAYAR */}
          <button
            disabled={isCheckoutDisabled}
            onClick={handleCheckout}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-xs rounded-xl shadow-lg transition active:scale-95 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Printer size={16} />
            Bayar & Cetak Struk
          </button>
        </div>

        {/* STRUK THERMAL MODAL */}
        {showReceipt && lastTransaction && (
          <div 
            id="printable-receipt"
            className="absolute inset-0 bg-white z-50 p-5 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="text-center space-y-1 border-b border-dashed border-slate-300 pb-3">
                <div className="flex justify-center text-emerald-600 mb-1 no-print">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="font-bold text-sm text-slate-800 uppercase tracking-wide">POS WARUNG ENTERPRISE</h2>
                <p className="text-[10px] text-slate-400">Jl. Raya Utama No. 123, Jakarta</p>
                <p className="text-[10px] text-slate-400">{lastTransaction.date}</p>
                <p className="text-[10px] font-mono text-slate-500 pt-1">No: {lastTransaction.orderId}</p>
              </div>

              {/* Rincian Item */}
              <div className="py-3 border-b border-dashed border-slate-300 space-y-2 text-xs font-mono">
                {lastTransaction.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-slate-700">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.quantity} x Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <span className="font-semibold">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>

              {/* Total & Pembayaran */}
              <div className="py-3 border-b border-dashed border-slate-300 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>Rp {lastTransaction.subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Pajak 10%</span>
                  <span>Rp {lastTransaction.tax.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-800 text-sm pt-1">
                  <span>TOTAL</span>
                  <span>Rp {lastTransaction.total.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-slate-500 pt-2 border-t border-slate-100">
                  <span>Metode</span>
                  <span className="font-bold">{lastTransaction.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Bayar</span>
                  <span>Rp {lastTransaction.payAmount.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Kembali</span>
                  <span>Rp {lastTransaction.changeAmount.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <p className="text-[10px] text-center text-slate-400 mt-4 italic">
                *** Terima kasih telah berbelanja ***
              </p>
            </div>

            {/* Tombol Aksi */}
            <div className="space-y-2 pt-4 border-t border-slate-100 no-print">
              <button
                onClick={handlePrint}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
              >
                <Printer size={16} />
                Cetak Struk Sekarang
              </button>
              <button
                onClick={handleFinish}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Selesai & Selesaikan Transaksi
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}