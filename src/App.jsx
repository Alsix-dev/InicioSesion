import "./styles/main.css";

import { 
  useState 
} from "react";

import {
  InterfazCambio
} from "./componentes/cambiar_interfaz/alt_barrel.js";

import {
  CrearMenu
} from "./componentes/sesion_interfaz/crear_menu.jsx";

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
      <InterfazCambio 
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
