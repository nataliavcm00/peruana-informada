import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #7b2ff7, #f107a3)',
      color: 'white',
      padding: '40px',
      textAlign: 'center'
    }}>

      <h1 style={{ fontSize: '40px' }}>
        PERUANA INFORMADA 🇵🇪
      </h1>

      <p style={{ maxWidth: '500px', margin: '20px auto' }}>
        Información clave sobre derechos laborales,
        violencia de género y protección para madres.
      </p>

      <div style={{ marginTop: '40px' }}>

        <button style={boton} onClick={() => navigate('/chat?cat=laboral')}>
          Derechos Laborales
        </button>

        <button style={boton} onClick={() => navigate('/chat?cat=violencia')}>
          Violencia de Género
        </button>

        <button style={boton} onClick={() => navigate('/chat?cat=madres')}>
          Protección para Madres
        </button>

      </div>

    </div>
  );
}

const boton = {
  display: 'block',
  margin: '10px auto',
  padding: '15px',
  width: '250px',
  borderRadius: '10px',
  border: 'none',
  background: 'white',
  color: '#7b2ff7',
  fontWeight: 'bold',
  cursor: 'pointer'
};

<p>
📖 Información confiable  
📲 Fácil de usar  
⚖️ Conexión con ayuda
</p>