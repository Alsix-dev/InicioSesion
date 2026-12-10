import { CrearAlternativa } from "./crear_alternativa.jsx";

export const InterfazAlternador = ({ config, onClick }) => {
    return (
        <div id="alt">
            <div id="logo">
                <img src="../styles/iconos/logo.png" alt="Logo" width="38" height="38"/>
                <h3>Logo</h3>
            </div>

            <CrearAlternativa
                titulo={config.alt.titulo}
                boton={config.alt.boton}
                id={config.id}
                onClick={onClick}
            />
        </div>
    );
}