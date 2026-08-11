import React, { useState } from 'react';
import { X, CreditCard, Banknote, QrCode } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, totalAmount, onSuccess }) {
  const [method, setMethod] = useState('cash');
  const [payAmount, setPayAmount] = useState('');

  if (!isOpen) return null;

  const change = Number(payAmount) - totalAmount;

  const handleProcess = () => {
    if (method === 'cash' && Number(payAmount) < totalAmount) {
      alert('Uang pembayaran kurang!');
      return;
    }
    onSuccess({
      method,
      payAmount: method === 'cash' ? Number(payAmount) : totalAmount,
      change: method === 'cash' ? change : 0,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-lg font-bold text-gray-800">Pembayaran</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg text-gray-500">
            <X size={20} />
          </button>
        </div>

        <div className="text-center py-2 bg-emerald-50 rounded-xl border border-emerald-100">
          <p className="text-xs text-emerald-600 font-semibold uppercase">Total Tagihan</p>
          <p className="text-2xl font-extrabold text-emerald-700">Rp {totalAmount.toLocaleString('id-ID')}</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-600 uppercase">Metode Pembayaran</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setMethod('cash')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                method === 'cash' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Banknote size={20} /> Tunai
            </button>
            <button
              onClick={() => setMethod('qris')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                method === 'qris' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <QrCode size={20} /> QRIS
            </button>
            <button
              onClick={() => setMethod('card')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition ${
                method === 'card' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <CreditCard size={20} /> Debit / Kartu
            </button>
          </div>
        </div>

        {method === 'cash' && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 uppercase">Nominal Uang (Rp)</label>
              <input
                type="number"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                placeholder="Masukkan jumlah uang"
                className="w-full mt-1 p-3 bg-gray-50 border rounded-xl text-lg font-bold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex justify-between gap-2">
              {[totalAmount, 50000, 100000].map((val) => (
                <button
                  key={val}
                  onClick={() => setPayAmount(val.toString())}
                  className="flex-1 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-semibold text-gray-700"
                >
                  Rp {val.toLocaleString('id-ID')}
                </button>
              ))}
            </div>
            {payAmount && (
              <div className="flex justify-between items-center text-sm font-semibold p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-500">Kembalian:</span>
                <span className={change >= 0 ? 'text-emerald-600 font-bold' : 'text-red-500'}>
                  Rp {change >= 0 ? change.toLocaleString('id-ID') : 'Kurang!'}
                </span>
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleProcess}
          className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20"
        >
          Konfirmasi Pembayaran
        </button>
      </div>
    </div>
  );
}