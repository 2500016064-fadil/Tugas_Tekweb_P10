import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '4rem 2rem',
          textAlign: 'center',
          borderRadius: '0 0 24px 24px',
        }}
      >
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          Selamat Datang di 📚 BookShelf
        </h1>
        <p
          style={{
            fontSize: '1.2rem',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 2rem',
          }}
        >
          Toko buku online sederhana yang dibangun dengan React Router DOM.
          Jelajahi koleksi buku pilihan kami!
        </p>
        <Link
          to="/books"
          style={{
            display: 'inline-block',
            backgroundColor: 'white',
            color: '#667eea',
            padding: '12px 32px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1rem',
          }}
        >
          Jelajahi Buku →
        </Link>
      </section>

      <section
        style={{ padding: '3rem 2rem', maxWidth: '900px', margin: '0 auto' }}
      >
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          Fitur yang Dipelajari
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {[
            { icon: '🧭', title: 'Client-Side Routing', desc: 'Navigasi tanpa reload halaman' },
            { icon: '🎯', title: 'NavLink Active', desc: 'Styling otomatis link aktif' },
            { icon: '🔗', title: 'URL Params', desc: 'Halaman detail dinamis' },
            { icon: '⚡', title: 'useEffect', desc: 'Fetch data saat mount' },
          ].map((f, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>
                {f.title}
              </h3>
              <p style={{ color: '#718096', fontSize: '0.85rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;