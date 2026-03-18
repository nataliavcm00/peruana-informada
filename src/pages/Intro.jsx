import { useNavigate } from "react-router-dom";

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #7c0f7c, #d12c8d)",
        color: "white",
        padding: "30px"
      }}
    >
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        En <span style={{ color: "#ece66c" }}>Peruana Informada</span> encontrarás:
      </h2>

      <div style={{ marginTop: "40px", lineHeight: 1.8, fontSize: "18px" }}>
        <p>✅ Derechos Laborales – Contratos, sueldos y beneficios</p>
        <p>✅ Violencia de Género – Prevención, apoyo y derechos</p>
        <p>✅ Protección para Madres – Asesoría y beneficios</p>
        <p>✅ Ayuda y Orientación – Contactos clave y chat asesor</p>
      </div>

      <button
        onClick={() => navigate("/home")}
        style={{
          marginTop: "50px",
          width: "100%",
          padding: "16px",
          borderRadius: "18px",
          border: "none",
          background: "#ece66c",
          fontWeight: "bold",
          fontSize: "18px"
        }}
      >
        INICIO
      </button>
    </div>
  );
}