import {
    ComplementoSesion,
    AlternativaSesion
} from '../../componentes/interfaz_sesion/inicio_sesion_barrel.js';

export const ConfigSesion = {
    titulo: "Iniciar sesión",
    boton: "Iniciar sesión",
    id: "IniciarSesion",
    formID: "form-sesion",

    campos: [
        {
            tipo: "email",
            name: "email",
            placeholder: "Email",
            autocomplete: "Email",
            required:true
        },
        {
            tipo: "password",
            name: "new-password",
            placeholder: "Ingresar contraseña",
            required: true
        }
    ],
    complementos: ComplementoSesion,
    alternativas: AlternativaSesion,

    alt: {
        titulo: "¡Bienvenido denuevo!",
        boton: "Registrate"
    }
}
