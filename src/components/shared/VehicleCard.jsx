import React from "react";

const VehicleCard = ({ vehicle, onSelectVehicle }) => {
  return (
    <div className="vehicle-card" onClick={() => onSelectVehicle(vehicle)}>
      <img src={vehicle.image} alt={vehicle.name} />
      <h3>{vehicle.name}</h3>
      <p>A partir de R$ {vehicle.price.toLocaleString("pt-BR")}</p>
      <button>Simular Agora</button>
    </div>
  );
};

export default VehicleCard;
