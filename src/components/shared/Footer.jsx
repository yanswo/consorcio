import React from "react";
import { FaCar, FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-about">
          <div className="logo">
            <FaCar />
            <span>AutoSim</span>
          </div>
          <p>
            Modernizando a forma de comprar seu carro. Simulação transparente
            para a melhor decisão.
          </p>
        </div>
        <div className="footer-links">
          <h4>Navegação</h4>
          <ul>
            <li>
              <a href="#vehicles">Veículos</a>
            </li>
            <li>
              <a href="#how-it-works">Como Funciona</a>
            </li>
            <li>
              <a href="#features">Vantagens</a>
            </li>
            <li>
              <a href="#faq">Dúvidas</a>
            </li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Siga-nos</h4>
          <div className="social-icons">
            <a
              href="https://wa.me/5582999999999"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AutoSim. Todos os direitos reservados.
          Feito com ❤️ em Maceió-AL.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
