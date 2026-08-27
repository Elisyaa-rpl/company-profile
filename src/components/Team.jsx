import { motion } from "framer-motion";
import imgAndi from "../assets/team-andi.jpg";
import imgSiti from "../assets/team-siti.jpg";
import imgBudi from "../assets/team-budi.jpg";

const teamMembers = [
  { name: "Andi Wijaya", role: "CEO", img: imgAndi },
  { name: "Siti Rahma", role: "CTO", img: imgSiti },
  { name: "Budi Santoso", role: "CMO", img: imgBudi },
];

export default function Team() {
  return (
    <section id="team" style={{ padding: "4rem 1.5rem", background: "#ffffff" }}>
      <h3 style={{ fontSize: "2rem", fontWeight: "700", textAlign: "center", marginBottom: "2.5rem" }}>
        Tim Kami
      </h3>

      {/* Grid 3 Kolom Sejajar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2rem",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {teamMembers.map((member, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            style={{
              background: "#f8fafc",
              padding: "2rem 1.5rem",
              borderRadius: "1rem",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src={member.img}
              alt={member.name}
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                objectFit: "cover", // Menjaga rasio foto agar tidak memanjang/gepeng
                marginBottom: "1rem",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            />
            <h4 style={{ margin: "0 0 0.25rem", fontSize: "1.2rem", color: "#0f172a" }}>{member.name}</h4>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.95rem" }}>{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}