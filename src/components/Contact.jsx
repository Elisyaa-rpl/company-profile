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
    <section id="contact" className="section section-light">
      <h3 className="section-heading">Hubungi Kami</h3>
      <p className="section-text">Siap membantu mewujudkan ide digital Anda. Kirimkan kebutuhan bisnis Anda, dan tim kami akan segera menghubungi.</p>

      <div className="contact-wrapper">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="section-card contact-card contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <h4>Terima kasih, {formData.nama}!</h4>
              <p>Pesan Anda telah kami terima. Kami akan menghubungi Anda melalui {formData.email}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <label className="contact-label">
                <span>Nama Lengkap</span>
                <input className="contact-input" type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
              </label>

              <label className="contact-label">
                <span>Email Perusahaan</span>
                <input className="contact-input" type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
              </label>

              <label className="contact-label">
                <span>Pesan Konsultasi</span>
                <textarea className="contact-textarea" name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
              </label>

              <button type="submit" className="contact-button">
                Kirim Pesan
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="contact-illustration section-card">
          <svg className="illustration-svg" viewBox="0 0 600 480" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi kontak">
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