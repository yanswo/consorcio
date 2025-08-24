import React from "react";
import { FaBalanceScale, FaHandshake, FaBullseye } from "react-icons/fa";
import { motion } from "framer-motion";

const featureList = [
  {
    icon: <FaBalanceScale />,
    title: "Comparação Transparente",
    description:
      "Veja lado a lado os custos totais, parcelas e benefícios do consórcio e do financiamento, sem letras miúdas.",
  },
  {
    icon: <FaBullseye />,
    title: "Simulação Personalizada",
    description:
      "Ajuste o valor da entrada no financiamento e explore diferentes prazos para encontrar o plano que cabe no seu bolso.",
  },
  {
    icon: <FaHandshake />,
    title: "Suporte de Especialistas",
    description:
      "Após a simulação, nossa equipe está pronta para entrar em contato e te guiar em cada passo do processo de aquisição.",
  },
];

const Features = () => {
  return (
    <section id="features" className="features-section">
      <h2>Vantagens do Nosso Simulador</h2>
      <div className="features-grid">
        {featureList.map((feature, index) => (
          <motion.div
            key={index}
            className="feature-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
