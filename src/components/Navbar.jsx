export default function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem',
        background: '#506ca9',
        color: '#fff'
      }}
    >
      <h2>TechNova</h2>

      <ul
        style={{
          display: 'flex',
          listStyle: 'none',
          gap: '1rem'
        }}
      >
        <li>Beranda</li>
        <li>Layanan</li>
        <li>Kontak</li>
      </ul>
    </nav>
  );
}