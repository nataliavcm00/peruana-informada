import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #7c0f7c, #d87f9c, #ece66c)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "30px",
        textAlign: "center"
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Conoce, exige, actúa.</h1>
      <p style={{ lineHeight: 1.6 }}>
        Aquí encuentras la información y el apoyo que necesitas para hacer valer tus derechos.
        Porque tu trabajo, tu seguridad y tu bienestar importan.
      </p>

      <button
        onClick={() => navigate("/intro")}
        style={{
          marginTop: "30px",
          padding: "16px",
          borderRadius: "18px",
          border: "none",
          background: "#ece66c",
          fontWeight: "bold",
          fontSize: "18px"
        }}
      >
        CONTINUAR
      </button>
    </div>
  );
}