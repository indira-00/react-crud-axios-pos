import React, { useState, useEffect } from 'react';

const PaginationApp = () => {
  // --- State Utama ---
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- State Paginasi ---
  const [currentPage, setCurrentPage] = useState(1); // Halaman aktif saat ini
  const limit = 5; // Jumlah data per halaman (Limit)

  // 1. Fetch Data dari API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Mengambil data dummy dari API
        const response = await fetch('https://dummyjson.com/products?limit=30');
        const result = await response.json();
        setData(result.products || []);
      } catch (error) {
        console.error('Gagal mengambil data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 2. Logika Paginasi (Client-Side)
  const totalData = data.length;
  const totalPages = Math.ceil(totalData / limit); // Hitung total halaman

  // Menentukan indeks awal dan akhir data untuk halaman saat ini
  const indexOfLastItem = currentPage * limit;
  const indexOfFirstItem = indexOfLastItem - limit;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

  // 3. Handler Tombol Navigasi
  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px', margin: 'auto' }}>
      <h2>Implementasi Paginasi Data</h2>

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <>
          {/* Tampilan List Data per Halaman */}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {currentItems.map((item) => (
              <li 
                key={item.id} 
                style={{ padding: '10px', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between' }}
              >
                <span>{item.id}. {item.title}</span>
                <strong>${item.price}</strong>
              </li>
            ))}
          </ul>

          {/* Kontrol Navigasi Paginasi */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
            <button 
              onClick={handlePrev} 
              disabled={currentPage === 1}
              style={{ padding: '8px 16px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
            >
              &laquo; Prev
            </button>

            <span>
              Halaman <strong>{currentPage}</strong> dari <strong>{totalPages}</strong>
            </span>

            <button 
              onClick={handleNext} 
              disabled={currentPage === totalPages}
              style={{ padding: '8px 16px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
            >
              Next &raquo;
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PaginationApp;