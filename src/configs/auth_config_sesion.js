import {
    ComplementoSesion,
    AlternativaSesion
} from '../components/interfaz_sesion/inicio_sesion_barrel.js';

import { PatronesCampo } from '../scripts/forms/reglas_inputs.js';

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
            pattern: PatronesCampo.email,
            autocomplete: "email",
            required:true,
            label: {
                id: "email",
                htmlFor: "email"
            }
        },
        {
            tipo: "password",
            name: "new-password",
            placeholder: "Ingresar contraseña",
            // pattern: PatronesCampo.password,
            autocomplete: "current-password",
            required: true,
            label: {
                id: "current-password",
                htmlFor: "current-password"
            }
        }
    ],
    complementos: ComplementoSesion,
    alternativas: AlternativaSesion,

    alt: {
        titulo: "¡Bienvenido denuevo!",
        boton: "Registrate"
    }
}
