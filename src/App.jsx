import { useState } from "react";
import "./App.css";
import { AnimatePresence } from "framer-motion";

// Importando Seções e Componentes
import Header from "./components/shared/Header";
import Hero from "./components/sections/Hero";
import HowItWorks from "./components/sections/HowItWorks";
import Features from "./components/sections/Features"; // <-- IMPORTAR
import FAQ from "./components/sections/FAQ";
import Footer from "./components/shared/Footer"; // <-- IMPORTAR
import VehicleCard from "./components/shared/VehicleCard";
import SimulationModal from "./components/shared/SimulationModal";
import { vehicleData } from "./data/vehicles";

function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleCloseModal = () => {
    setSelectedVehicle(null);
  };

  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <section id="vehicles" className="vehicles-section">
          <h2>Nossos Veículos</h2>
          <div className="vehicle-grid">
            {vehicleData.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelectVehicle={handleSelectVehicle}
              />
            ))}
          </div>
        </section>
        <HowItWorks />
        <Features /> {/* <-- ADICIONAR AQUI */}
        <FAQ />
      </main>
      <Footer /> {/* <-- ADICIONAR AQUI */}
      <AnimatePresence>
        {selectedVehicle && (
          <SimulationModal
            vehicle={selectedVehicle}
            closeModal={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
