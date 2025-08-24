import React from "react";
import { FaCar } from "react-icons/fa";

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">
        <FaCar />
        <span>AutoSim</span>
      </div>
      <nav>
        <a href="#vehicles">Veículos</a>
        <a href="#how-it-works">Como Funciona</a>
        <a href="#faq">Dúvidas</a>
      </nav>
    </header>
  );
};

export default Header;
