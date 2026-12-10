import "./styles/main.css";

import { 
  useState 
} from "react";

import {
  InterfazCambio
} from "../src/components/cambiar_interfaz/InterfazCambio.jsx";

import {
  CrearMenu
} from "../src/components/sesion_interfaz/crear_menu.jsx";

import {
  ConfigSesion,
  ConfigRegistro
} from "./configs/configs_barrel.js";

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
