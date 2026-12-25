import { useState, useEffect } from 'react';
import { books } from '../data/books';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';

function BookList() {
  const [bookList, setBookList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Semua');

  // ✅ useEffect dengan dependency array [] — simulasi fetch data dari API
  useEffect(() => {
    const timer = setTimeout(() => {
      setBookList(books);
      setLoading(false);
    }, 800); // simulasi loading 0.8 detik
    return () => clearTimeout(timer);
  }, []);

  const genres = ['Semua', ...new Set(books.map((b) => b.genre))];

  const filtered = bookList.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === 'Semua' || b.genre === genre;
    return matchSearch && matchGenre;
  });

  if (loading) return <Loading text="Memuat daftar buku..." />;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Daftar Buku</h1>

      {/* Search & Filter — BONUS */}
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <input
          type="text"
          placeholder="🔍 Cari judul atau penulis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: '1 1 250px',
            padding: '10px 14px',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '1rem',
          }}
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{
            padding: '10px 14px',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '1rem',
            backgroundColor: 'white',
          }}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#718096', padding: '2rem' }}>
          Tidak ada buku yang cocok dengan pencarian "{search}".
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;