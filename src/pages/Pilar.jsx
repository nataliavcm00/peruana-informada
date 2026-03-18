import { useParams, useNavigate } from "react-router-dom";
import { pilares } from "../utils/data";

export default function Pilar() {
  const { tipo } = useParams();
  const navigate = useNavigate();

  const pilar = pilares[tipo];

  if (!pilar) return <div style={{ padding: 30 }}>Pilar no encontrado</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f2f6", padding: "20px" }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ← Volver
      </button>

      <h2 style={{ marginBottom: "20px" }}>{pilar.titulo}</h2>

      {pilar.items.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#8a1589",
            color: "white",
            padding: "20px",
            borderRadius: "20px",
            marginBottom: "18px",
            boxShadow: "0 6px 14px rgba(0,0,0,0.2)"
          }}
        >
          <h3>{item.titulo}</h3>
          <p>{item.resumen}</p>
          <button
            onClick={() => navigate(`/detail/${tipo}/${item.id}`)}
            style={{
              marginTop: "10px",
              background: "#ece66c",
              border: "none",
              borderRadius: "14px",
              padding: "10px 16px",
              fontWeight: "bold"
            }}
          >
            Ver más
          </button>
        </div>
      ))}
    </div>
  );
}
