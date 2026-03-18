import { useState } from "react";
import { respuestasChat } from "../utils/data";
import { useNavigate } from "react-router-dom";

export default function Chat() {
  const [mensaje, setMensaje] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const navigate = useNavigate();

  const responder = () => {
    const texto = mensaje.toLowerCase();

    const match = respuestasChat.find((r) =>
      r.keywords.some((k) => texto.includes(k))
    );

    if (match) {
      setRespuesta(match.respuesta);
    } else {
      setRespuesta(
        "Gracias por escribir. Te recomendamos revisar una de las categorías principales o usar los contactos útiles para recibir orientación más específica."
      );
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff8fc", padding: "20px" }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ← Volver
      </button>

      <h2>Chat de orientación</h2>
      <p>Escribe tu duda y recibirás una orientación inicial.</p>

      <textarea
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        placeholder="Ejemplo: No me quieren pagar CTS / Quiero denunciar violencia / No recibo pensión de alimentos"
        style={{
          width: "100%",
          height: "120px",
          marginTop: "14px",
          padding: "14px",
          borderRadius: "14px"
        }}
      />

      <button
        onClick={responder}
        style={{
          marginTop: "12px",
          width: "100%",
          padding: "14px",
          borderRadius: "16px",
          border: "none",
          background: "#8a1589",
          color: "white",
          fontWeight: "bold"
        }}
      >
        Consultar
      </button>

      {respuesta && (
        <div
          style={{
            marginTop: "20px",
            background: "#f2e8f3",
            padding: "16px",
            borderRadius: "16px",
            lineHeight: 1.6
          }}
        >
          {respuesta}
        </div>
      )}
    </div>
  );
}