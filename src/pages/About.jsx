function About() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>Tentang BookShelf</h1>
      <p style={{ lineHeight: 1.8, marginBottom: '1rem' }}>
        <strong>BookShelf</strong> adalah aplikasi demo toko buku online
        yang dibuat untuk mempelajari konsep <em>client-side routing</em>{' '}
        menggunakan <strong>React Router DOM</strong>.
      </p>
      <p style={{ lineHeight: 1.8, marginBottom: '1rem' }}>
        Aplikasi ini merupakan tugas Praktikum 12 mata kuliah Teknologi Web
        dan mendemonstrasikan penggunaan:
      </p>
      <ul style={{ lineHeight: 2, paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
        <li>BrowserRouter, Routes, dan Route</li>
        <li>Nested route dengan layout bersama (Navbar + Footer)</li>
        <li>NavLink dengan active styling dinamis</li>
        <li>URL parameters (<code>useParams</code>) untuk halaman detail</li>
        <li>Programmatic navigation (<code>useNavigate</code>)</li>
        <li>
          <code>useEffect</code> untuk simulasi fetch data
        </li>
      </ul>

      <div
        style={{
          backgroundColor: '#ebf8ff',
          padding: '1.5rem',
          borderRadius: '12px',
          borderLeft: '4px solid #4299e1',
        }}
      >
        <h3 style={{ marginBottom: '0.5rem' }}>👨‍💻 Pembuat</h3>
        <p style={{ lineHeight: 1.7 }}>
          Mahasiswa Teknologi Web · Praktikum 12 · 2024
        </p>
      </div>
    </div>
  );
}

export default About;