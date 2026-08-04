import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [arquetipo, setArquetipo] = useState("becaria");
  const [escenarioSeleccionado, setEscenarioSeleccionado] = useState(null);
  const [juegoEmpezado, setJuegoEmpezado] = useState(false);

  // Estados para controlar la animación de error (shake)
  const [errorNombre, setErrorNombre] = useState(false);
  const [errorEscenario, setErrorEscenario] = useState(false);

  const seleccionarEscenario = (nombreEscenario) => {
    setEscenarioSeleccionado(nombreEscenario);
  };

  // Función de validación con animación
  const validarCampos = () => {
    let hayError = false;

    if (!nombre.trim()) {
      setErrorNombre(true);
      hayError = true;
    }

    if (!escenarioSeleccionado) {
      setErrorEscenario(true);
      hayError = true;
    }

    // Se remueve la clase de error a los 400ms para poder repetir la animación
    if (hayError) {
      setTimeout(() => {
        setErrorNombre(false);
        setErrorEscenario(false);
      }, 400);
    }

    return !hayError;
  };

  const empezarHistoria = () => {
    const esValido = validarCampos();
    if (esValido) {
      setJuegoEmpezado(true);
    }
  };

  // PANTALLA 2: Cuando el juego ya empezó
  if (juegoEmpezado) {
    return (
      <div className="contenedor-juego">
        <h1 className="titulo-principal">Dorama Interactivo</h1>

        <div className="caja-cristal" style={{ textAlign: "center" }}>
          <h3>¡Bienvenida, {nombre}!</h3>
          <p>
            Tu historia como <strong>{arquetipo.toUpperCase()}</strong> acaba de
            comenzar...
          </p>
        </div>

        <button
          className="boton-principal"
          onClick={() => setJuegoEmpezado(false)}
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  // PANTALLA 1: Menú de inicio
  return (
    <div className="contenedor-juego">
      <h1 className="titulo-principal">Dorama Interactivo</h1>

      <div className="caja-cristal">
        <label className="label-juego">Nombre de la Protagonista:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={`input-juego ${errorNombre ? "campo-error" : ""}`}
          placeholder="Ji-woo"
        />

        <div
          className={`escenario-card ${
            escenarioSeleccionado === "oficina" ? "seleccionada" : ""
          } ${errorEscenario ? "campo-error" : ""}`}
          onClick={() => seleccionarEscenario("oficina")}
        >
          <span className="icono-escenario">🏢</span>
          <div>
            <h4>Escenario 1: La Oficina</h4>
            <p>Entrás como becaria a la empresa. ¡Que empiece el drama!</p>
          </div>
        </div>

        <div className="escenario-card bloqueado">
          <span className="icono-escenario">🔒</span>
          <div>
            <h4>Escenario 2: La Mansión</h4>
            <p>Próximamente...</p>
          </div>
        </div>
      </div>

      <button
        className="boton-principal"
        onMouseEnter={validarCampos}
        onTouchStart={validarCampos}
        onClick={empezarHistoria}
      >
        Empezar Mi Historia 🎬
      </button>
    </div>
  );
}

export default App;