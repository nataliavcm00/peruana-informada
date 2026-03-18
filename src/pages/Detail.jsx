import { useParams, useNavigate } from "react-router-dom";
import { pilares } from "../utils/data";

export default function Detail() {
  const { tipo, itemId } = useParams();
  const navigate = useNavigate();

  const item = pilares[tipo]?.items.find((i) => i.id === itemId);

  if (!item) return <div style={{ padding: 30 }}>Contenido no encontrado</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#fff8fc", padding: "24px" }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ← Volver
      </button>

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "24px",
          boxShadow: "0 6px 14px rgba(0,0,0,0.12)"
        }}
      >
        <h2 style={{ color: "#8a1589" }}>{item.titulo}</h2>
        <p style={{ marginTop: "16px", lineHeight: 1.7 }}>{item.detalle}</p>
      </div>
    </div>
  );
}