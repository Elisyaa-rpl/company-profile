import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ nama: "", email: "", pesan: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.email && formData.pesan) {
      setSubmitted(true);
    } else {
      alert("Mohon isi semua kolom!");
    }
  };

  return (
    <section id="contact" style={{ padding: "4rem 1.5rem", background: "#f8fafc" }}>
      <div style={{ textAlignment: "center", textAlign: "center", marginBottom: "2rem" }}>
        <h3 style={{ fontSize: "2rem", fontWeight: "700", margin: "0 0 0.5rem" }}>Hubungi Kami</h3>
        <p style={{ color: "#475569", maxWidth: "600px", margin: "0 auto" }}>
          Siap membantu mewujudkan ide digital Anda. Kirimkan kebutuhan bisnis Anda, dan tim kami akan segera menghubungi.
        </p>
      </div>

      {/* Grid 2 Kolom Bersebelahan */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          maxWidth: "1000px",
          margin: "0 auto",
          alignItems: "center",
        }}
      >
        {/* Kolom Kiri: Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: "#ffffff",
            padding: "2rem",
            borderRadius: "1rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          {submitted ? (
            <div style={{ background: "#ecfdf3", padding: "1.5rem", borderRadius: "0.5rem", color: "#166534" }}>
              <h4 style={{ margin: "0 0 0.5rem" }}>Terima kasih, {formData.nama}!</h4>
              <p style={{ margin: 0 }}>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "left" }}>
                <label style={{ fontWeight: "600", fontSize: "0.9rem", color: "#334155" }}>Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  placeholder="Masukkan nama lengkap"
                  value={formData.nama}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "left" }}>
                <label style={{ fontWeight: "600", fontSize: "0.9rem", color: "#334155" }}>Email Perusahaan</label>
                <input
                  type="email"
                  name="email"
                  placeholder="nama@perusahaan.com"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "left" }}>
                <label style={{ fontWeight: "600", fontSize: "0.9rem", color: "#334155" }}>Pesan Konsultasi</label>
                <textarea
                  name="pesan"
                  placeholder="Tuliskan pesan Anda..."
                  value={formData.pesan}
                  onChange={handleChange}
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                    resize: "vertical",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  background: "linear-gradient(135deg, #2563eb 0%, #6366f1 100%)",
                  color: "#ffffff",
                  padding: "0.85rem",
                  border: "none",
                  borderRadius: "9999px",
                  fontWeight: "700",
                  cursor: "pointer",
                  marginTop: "0.5rem",
                }}
              >
                Kirim Pesan
              </button>
            </form>
          )}
        </motion.div>

        {/* Kolom Kanan: Gambar Ilustrasi */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            background: "#ffffff",
            padding: "2rem",
            borderRadius: "1rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg style={{ width: "100%", height: "auto", maxWidth: "400px" }} viewBox="0 0 600 480" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
              <linearGradient id="g2" x1="0" x2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="600" height="480" rx="20" fill="url(#g1)" opacity="0.05" />
            <g transform="translate(48,48) scale(1.05)">
              <rect x="0" y="0" width="240" height="160" rx="14" fill="url(#g2)" opacity="0.95" />
              <rect x="18" y="24" width="204" height="18" rx="8" fill="#fff" opacity="0.95" />
              <rect x="18" y="56" width="140" height="12" rx="8" fill="#eef2ff" />
              <circle cx="192" cy="120" r="34" fill="#fff" opacity="0.9" />
              <path d="M280 28c20 0 36 16 36 36v64c0 20-16 36-36 36H40c-20 0-36-16-36-36V64C4 44 20 28 40 28h240z" fill="#fff" opacity="0.9" />
            </g>
            <g transform="translate(320,170) scale(1.05)">
              <path d="M44 0c24 0 44 20 44 44s-20 44-44 44-44-20-44-44S20 0 44 0z" fill="url(#g2)" opacity="0.98" />
              <path d="M14 80c9-16 32-28 60-28s51 12 60 28" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
            </g>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}