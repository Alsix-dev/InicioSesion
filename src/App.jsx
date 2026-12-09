import "./styles/main.css";

import { 
  useState 
} from "react";

import {
  ConfigSesion,
  ConfigRegistro
} from "../src/scripts/configuraciones/configs_barrel.js";

import {
  VerificarRegistro,
  VerificarSesion
} from "../src/scripts/verif_sesion/verif_registro.js";

import { 
  ConstructorInterfaz 
} from "../src/componentes/interfaz/constructor_interfaz.jsx";

function App(){
  const [config, setConfig] = useState(ConfigSesion);

  const HandleMenu = () => {
    setConfig(
      config.id === "IniciarSesion"
      ? ConfigRegistro
      : ConfigSesion
    );
  }

  const HandleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    if(config.formID === "form-registro"){
        if(VerificarRegistro(formData)){
            console.log("La cuenta se creo correctamente");
        }
    } else if(config.formID === "form-sesion"){
        if(VerificarSesion(formData)){
            console.log("La cuenta inicio sesion correctamente");
        }
    }
  }

  const { alternar, menu } = ConstructorInterfaz(config, HandleSubmit);

  return (
    <>
        <div id="alt">
            <div id="logo">
                <img src="../styles/iconos/logo.png" alt="Logo" width="38" height="38"/>
                <h3>Logo</h3>
            </div>
            {alternar(HandleMenu)}
        </div>

        <div id="auth">
          {menu}
        </div>
    </>
  )
}

export default App
