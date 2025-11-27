import React from "react";
import ContactForm from "./ContactForm";
import "./contact.css";

export default function ContactPage() {
  return (
    <div className="contact-page">

      <h1 className="title">Contato - Minha Empresa</h1>

      <p className="subtitle">
        Entre em contato conosco! Ficaremos felizes em responder.
      </p>

      {/* FORMULÁRIO */}
      <ContactForm />

      {/* INFORMAÇÕES DE CONTATO */}
      <div className="contact-info">
        <h2>Informações de Contato</h2>

        <p><strong>E-mail:</strong> contato@minhaempresa.com</p>
        <p><strong>Telefone / WhatsApp:</strong> (11) 99999-9999</p>

        <h3>Endereço</h3>
        <p>Rua Exemplo, 123 - Centro<br />São Paulo - SP</p>

        <h3>Horário de Atendimento</h3>
        <p>Segunda a Sexta: 08h às 18h</p>

        <h3>Redes Sociais</h3>
        <ul className="social-links">
          <li><a href="https://instagram.com" target="_blank">Instagram</a></li>
          <li><a href="https://facebook.com" target="_blank">Facebook</a></li>
          <li><a href="https://linkedin.com" target="_blank">LinkedIn</a></li>
        </ul>
      </div>

    </div>
  );
}
