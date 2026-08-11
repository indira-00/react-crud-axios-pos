import React from 'react';
import { X, Printer, CheckCircle } from 'lucide-react';

export default function ReceiptModal({ isOpen, onClose, transactionData }) {
  if (!isOpen || !transactionData) return null;

  const { items, subtotal, tax, total, paymentInfo } = transactionData;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
        <div className="text-center space-y-1 border-b pb-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <CheckCircle size={28} />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Transaksi Berhasil!</h2>
          <p className="text-xs text-gray-400">POS Warung • Cabang Utama</p>
        </div>

        <div className="space-y-2 text-xs divide-y">
          <div className="space-y-1.5 pb-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-700">
                <span>{item.name} x{item.qty}</span>
                <span className="font-semibold">Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
              </div>
            ))}
          </div>
          <div className="pt-2 space-y-1">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Pajak (10%)</span>
              <span>Rp {tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-gray-900 pt-1">
              <span>Total</span>
              <span className="text-emerald-600">Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>
          {paymentInfo.method === 'cash' && (
            <div className="pt-2 space-y-1 text-gray-500">
              <div className="flex justify-between">
                <span>Bayar</span>
                <span>Rp {paymentInfo.payAmount.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-800">
                <span>Kembalian</span>
                <span>Rp {paymentInfo.change.toLocaleString('id-ID')}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 text-xs"
          >
            <Printer size={16} /> Cetak Struk
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition text-xs"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}