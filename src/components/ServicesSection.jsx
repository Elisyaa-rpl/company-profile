import ServiceCard from './ServiceCard';

export default function ServicesSection() {
  const dataLayanan = [
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];

  return (
    <section id='Services' style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Layanan Kami</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {dataLayanan.map((item) => (
          <ServiceCard
            key={item.id}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </section>
  );
  <section id='Services' style={{ padding: '2rem', textAlign: 'center' }}></section>
}