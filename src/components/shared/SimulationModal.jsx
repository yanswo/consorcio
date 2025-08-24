import React, { useState } from "react";
import { motion } from "framer-motion";
import ComparisonChart from "./ComparisonChart";

const FINANCING_INTEREST_RATE = 0.018;

const SimulationModal = ({ vehicle, closeModal }) => {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({ name: "", whatsapp: "" });
  const [downPayment, setDownPayment] = useState(0);
  const [simulationResult, setSimulationResult] = useState(null);

  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (userData.name && userData.whatsapp) {
      setStep(2);
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  const handleSimulation = (type, numInstallments) => {
    const principal = vehicle.price - downPayment;
    const i = FINANCING_INTEREST_RATE;
    const nFinancing = numInstallments;
    const monthlyPaymentFinancing =
      principal > 0
        ? (principal * (i * Math.pow(1 + i, nFinancing))) /
          (Math.pow(1 + i, nFinancing) - 1)
        : 0;
    const totalPaidFinancing =
      monthlyPaymentFinancing * nFinancing + downPayment;

    const adminFee = 0.15;
    const nConsortium = type === "consortium" ? numInstallments : 72;
    const totalAmountConsortium = vehicle.price * (1 + adminFee);
    const monthlyPaymentConsortium = totalAmountConsortium / nConsortium;

    setSimulationResult({
      type: type,
      installments: numInstallments,
      financing: {
        monthlyPayment: monthlyPaymentFinancing,
        totalPaid: totalPaidFinancing,
      },
      consortium: {
        monthlyPayment: monthlyPaymentConsortium,
        totalPaid: totalAmountConsortium,
        installments: nConsortium,
      },
    });
    setStep(3);
  };

  const formatCurrency = (value) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="modal-content"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
      >
        <button className="close-button" onClick={closeModal}>
          &times;
        </button>
        <h2>Simulação para {vehicle.name}</h2>
        <p className="vehicle-price">
          Valor do Veículo: {formatCurrency(vehicle.price)}
        </p>

        {step === 1 && (
          <form onSubmit={handleUserSubmit}>
            <p>Preencha seus dados para começar:</p>
            <input
              type="text"
              placeholder="Seu Nome Completo"
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
              required
            />
            <input
              type="tel"
              placeholder="Seu WhatsApp (XX) XXXXX-XXXX"
              value={userData.whatsapp}
              onChange={(e) =>
                setUserData({ ...userData, whatsapp: e.target.value })
              }
              required
            />
            <button type="submit">Continuar</button>
          </form>
        )}

        {step === 2 && (
          <div className="simulation-options">
            <h3>Olá, {userData.name}! Escolha como simular:</h3>

            <div className="option-section financing">
              <h4>
                <span role="img" aria-label="money">
                  💰
                </span>{" "}
                Financiamento
              </h4>
              {}
              <p className="info-rate">
                Taxa de juros aplicada:{" "}
                <strong>
                  {(FINANCING_INTEREST_RATE * 100).toFixed(1)}% ao mês
                </strong>
                .
              </p>
              <label>Valor da Entrada (opcional):</label>
              <input
                type="number"
                placeholder="R$ 0,00"
                onChange={(e) =>
                  setDownPayment(parseFloat(e.target.value) || 0)
                }
              />
              <div className="button-group">
                <button onClick={() => handleSimulation("financing", 24)}>
                  24x
                </button>
                <button onClick={() => handleSimulation("financing", 36)}>
                  36x
                </button>
                <button onClick={() => handleSimulation("financing", 48)}>
                  48x
                </button>
              </div>
            </div>

            <div className="option-section consortium">
              <h4>
                <span role="img" aria-label="group">
                  👥
                </span>{" "}
                Consórcio
              </h4>
              <p>
                Planos sem juros, com parcelas reduzidas pela taxa de
                administração.
              </p>
              <div className="button-group">
                <button onClick={() => handleSimulation("consortium", 60)}>
                  60x
                </button>
                <button onClick={() => handleSimulation("consortium", 72)}>
                  72x
                </button>
                <button onClick={() => handleSimulation("consortium", 80)}>
                  80x
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && simulationResult && (
          <div className="simulation-results">
            <h3>Resultado da Simulação</h3>
            <div className="results-comparison">
              <div className="result-card financing-card">
                <h4>Financiamento</h4>
                <p>
                  <span>Entrada:</span> {formatCurrency(downPayment)}
                </p>
                {}
                <p>
                  <span>Taxa de Juros:</span>{" "}
                  {(FINANCING_INTEREST_RATE * 100).toFixed(1)}% a.m.
                </p>
                <p>
                  <span>Parcelas:</span> {simulationResult.installments}x de{" "}
                  {formatCurrency(simulationResult.financing.monthlyPayment)}
                </p>
                <p>
                  <span>Custo Total:</span>{" "}
                  {formatCurrency(simulationResult.financing.totalPaid)}
                </p>
              </div>
              <div className="result-card consortium-card">
                <h4>Consórcio</h4>
                <p>
                  <span>Taxa de Adm.:</span> 15.0% (inclusa)
                </p>
                <p>
                  <span>Parcelas:</span>{" "}
                  {simulationResult.consortium.installments}x de{" "}
                  {formatCurrency(simulationResult.consortium.monthlyPayment)}
                </p>
                <p>
                  <span>Custo Total:</span>{" "}
                  {formatCurrency(simulationResult.consortium.totalPaid)}
                </p>
                <p className="info">
                  Baseado em um plano de{" "}
                  {simulationResult.consortium.installments} meses.
                </p>
              </div>
            </div>

            <h4>Comparativo de Custo Total</h4>
            <ComparisonChart
              financingTotal={simulationResult.financing.totalPaid}
              consortiumTotal={simulationResult.consortium.totalPaid}
            />

            <button onClick={() => setStep(2)}>Simular Novamente</button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default SimulationModal;
