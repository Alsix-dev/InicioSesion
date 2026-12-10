import "./styles/main.css";

import { 
  useState 
} from "react";

import {
  InterfazAlternador
} from "../src/componentes/alternar interfaz/alt_barrel.js";

import {
  CrearMenu
} from "../src/componentes/formularios/ui_sesion.jsx";

import {
  ConfigSesion,
  ConfigRegistro
} from "../src/scripts/configuraciones/configs_barrel.js";

function App(){
  const [config, setConfig] = useState(ConfigSesion);

  const HandleMenu = () => {
    setConfig(
      config.id === "IniciarSesion"
      ? ConfigRegistro
      : ConfigSesion
    );
  }

  return (
    <>
      <InterfazAlternador 
        config={config}
        onClick={HandleMenu}
      />

      <CrearMenu
        config={config}
      />
    </>
  )
}

export default App
