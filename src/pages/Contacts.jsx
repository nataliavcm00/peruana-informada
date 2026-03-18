import { contactos } from "../utils/data";
import { useNavigate } from "react-router-dom";

export default function Contacts() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#f7f2f6", padding: "20px" }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ← Volver
      </button>

      <h2>Contactos de ayuda</h2>

      {contactos.map((c, index) => (
        <div
          key={index}
          style={{
            background: "#8a1589",
            color: "white",
            padding: "20px",
            borderRadius: "18px",
            marginTop: "16px"
          }}
        >
          <h3>{c.nombre}</h3>
          <p>{c.descripcion}</p>
          <strong>{c.telefono}</strong>
        </div>
      ))}
    </div>
  );
}