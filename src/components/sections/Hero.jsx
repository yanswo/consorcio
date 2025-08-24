import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Elementos para o fundo animado */}
      <div className="animated-shape shape1"></div>
      <div className="animated-shape shape2"></div>
      <div className="animated-shape shape3"></div>

      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          O carro dos seus sonhos, mais perto do que você imagina.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Simule de forma transparente e encontre o plano perfeito para você.
          Compare consórcio e financiamento lado a lado.
        </motion.p>
        <motion.a
          href="#vehicles"
          className="cta-button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Começar Simulação
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
