import React from "react";
import { FaMousePointer, FaWpforms, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaMousePointer />,
      title: "1. Escolha o Veículo",
      description:
        "Navegue por nossa seleção e clique no carro que deseja simular.",
    },
    {
      icon: <FaWpforms />,
      title: "2. Informe seus Dados",
      description:
        "Preencha seu nome e contato para que possamos personalizar sua oferta.",
    },
    {
      icon: <FaChartLine />,
      title: "3. Compare os Planos",
      description:
        "Veja os resultados do financiamento e consórcio, com gráficos e detalhes.",
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works-section">
      <h2>Como Funciona?</h2>
      <div className="steps-container">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="step-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
