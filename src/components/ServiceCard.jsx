export default function ServiceCard({ title, description, icon }) {
  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px', width: '250px' }}>
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}