import React, { useState } from "react";
import "./contact.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Mensagem enviada com sucesso! Obrigado pelo contato.");

    setFormData({
      nome: "",
      email: "",
      mensagem: "",
    });
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>Nome</label>
      <input
        type="text"
        name="nome"
        placeholder="Seu nome"
        value={formData.nome}
        onChange={handleChange}
        required
      />

      <label>E-mail</label>
      <input
        type="email"
        name="email"
        placeholder="Seu e-mail"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Mensagem</label>
      <textarea
        name="mensagem"
        placeholder="Escreva sua mensagem..."
        value={formData.mensagem}
        onChange={handleChange}
        required
      ></textarea>

      <button type="submit">Enviar Mensagem</button>
    </form>
  );
}
