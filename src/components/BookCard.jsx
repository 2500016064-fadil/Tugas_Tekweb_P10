import { Link } from 'react-router-dom';

function BookCard({ book }) {
  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: '160px',
          background:
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem',
        }}
      >
        {book.cover}
      </div>

      <div
        style={{
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            backgroundColor: '#ebf8ff',
            color: '#2b6cb0',
            padding: '2px 8px',
            borderRadius: '10px',
            alignSelf: 'flex-start',
          }}
        >
          {book.genre}
        </span>

        <h3 style={{ margin: '8px 0 4px', fontSize: '1.1rem' }}>
          {book.title}
        </h3>
        <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '4px' }}>
          {book.author} · {book.year}
        </p>
        <p
          style={{
            color: '#f6ad55',
            fontSize: '0.85rem',
            marginBottom: '8px',
          }}
        >
          ⭐ {book.rating}
        </p>
        <p
          style={{
            color: '#38a169',
            fontWeight: 'bold',
            marginBottom: '12px',
          }}
        >
          {formatRupiah(book.price)}
        </p>

        <Link
          to={`/books/${book.id}`}
          style={{
            display: 'block',
            textAlign: 'center',
            backgroundColor: '#4299e1',
            color: 'white',
            padding: '8px',
            borderRadius: '6px',
            fontSize: '0.9rem',
            marginTop: 'auto',
          }}
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}

export default BookCard;