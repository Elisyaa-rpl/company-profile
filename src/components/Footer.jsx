import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        &copy; 2025 MyCompany. All rights reserved.
      </motion.p>
    </footer>
  );
}


