import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { books } from '../data/books';
import Loading from '../components/Loading';

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ useEffect dengan dependency array [id] — re-run saat ID berubah
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = books.find((b) => b.id === Number(id));
      setBook(found || null);
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [id]);

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);

  if (loading) return <Loading text="Memuat detail buku..." />;

  if (!book) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2>Buku tidak ditemukan</h2>
        <p style={{ color: '#718096', margin: '1rem 0' }}>
          Buku dengan ID "{id}" tidak ada dalam database.
        </p>
        <button
          onClick={() => navigate('/books')}
          style={{
            padding: '10px 24px',
            backgroundColor: '#4299e1',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Kembali ke Daftar Buku
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      {/* Breadcrumb */}
      <p
        style={{
          marginBottom: '1rem',
          color: '#718096',
          fontSize: '0.9rem',
        }}
      >
        <Link to="/books" style={{ color: '#4299e1' }}>
          Buku
        </Link>
        {' > '}
        {book.title}
      </p>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Cover */}
        <div
          style={{
            flex: '1 1 250px',
            height: '300px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '7rem',
          }}
        >
          {book.cover}
        </div>

        {/* Detail */}
        <div style={{ flex: '1 1 300px' }}>
          <span
            style={{
              fontSize: '0.8rem',
              backgroundColor: '#ebf8ff',
              color: '#2b6cb0',
              padding: '4px 12px',
              borderRadius: '12px',
            }}
          >
            {book.genre}
          </span>
          <h1 style={{ margin: '12px 0 4px', fontSize: '1.8rem' }}>
            {book.title}
          </h1>
          <p style={{ color: '#718096', marginBottom: '8px' }}>
            oleh <strong>{book.author}</strong> · {book.year}
          </p>
          <p
            style={{
              color: '#f6ad55',
              marginBottom: '1rem',
              fontSize: '1rem',
            }}
          >
            ⭐ {book.rating} / 5
          </p>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#38a169',
              fontWeight: 'bold',
              marginBottom: '1rem',
            }}
          >
            {formatRupiah(book.price)}
          </p>
          <p
            style={{
              lineHeight: 1.7,
              color: '#4a5568',
              marginBottom: '1.5rem',
            }}
          >
            {book.description}
          </p>

          <h3 style={{ marginBottom: '0.5rem' }}>Informasi</h3>
          <ul style={{ paddingLeft: '1.2rem', lineHeight: 2 }}>
            <li>Penerbit: {book.publisher}</li>
            <li>Jumlah Halaman: {book.pages} halaman</li>
            <li>Tahun Terbit: {book.year}</li>
            <li>Genre: {book.genre}</li>
          </ul>
        </div>
      </div>

      {/* Tombol kembali dengan useNavigate(-1) */}
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: '10px 24px',
            backgroundColor: '#718096',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          ← Kembali
        </button>
        <button
          onClick={() => navigate('/books')}
          style={{
            padding: '10px 24px',
            backgroundColor: '#4299e1',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Semua Buku
        </button>
      </div>
    </div>
  );
}

export default BookDetail;