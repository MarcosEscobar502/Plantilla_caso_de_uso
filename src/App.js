import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    nombre: "",
    objetivo: "",
    actores: "",
    precondiciones: "",
    flujo: "",
    alternativas: "",
    postcondiciones: "",
    reglas: "",
    comentarios: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generarPDF = () => {
    const contenido = document.getElementById("formulario-pdf");
    html2pdf()
      .set({
        margin: 0.5,
        filename: "caso-de-uso.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
      })
      .from(contenido)
      .save();
  };

  return (
    <div className="container">
      <h1 className="titulo">Formulario de Caso de Uso</h1>
      <div id="formulario-pdf">
        {Object.entries(form).map(([key, value]) => (
          <div key={key} className="campo">
            <label className="label">{key.charAt(0).toUpperCase() + key.slice(1)}</label>
            <textarea
              className="textarea"
              name={key}
              value={value}
              onChange={handleChange}
              placeholder={`Escribe ${key} aquí...`}
            />
          </div>
        ))}
      </div>
      <div className="boton-container">
        <button className="boton" onClick={generarPDF}>Generar PDF</button>
      </div>
    </div>
  );
}
