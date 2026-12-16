import { PatronesCampo } from "../scripts/forms/reglas_inputs";

export const ConfigRegistro = {
    titulo: "Registrar cuenta",
    boton: "Crear cuenta",
    id: "RegistrarCuenta",
    formID: "form-registro",

    campos: [
        {
            tipo: "text",
            name: "username",
            placeholder: "Nombre de usuario",
            pattern: PatronesCampo.username,
            minlength: 3,
            maxlength: 30,
            // title: "Usa de 3 a 30 caracteres: letras, números, espacios, puntos y guiones",
            title: "Usa de 3 a 30 caracteres: letras, números y guiones",
            autocomplete: "given-name",
            required: true,
            label: {
                id: "username",
                htmlFor: "username"
            }
        },
        {
            tipo: "email",
            name: "email",
            placeholder: "Email",
            minlength: 8,
            maxlength: 254,
            pattern: PatronesCampo.email,
            autocomplete: "email",
            required: true,
            label: {
                id: "email",
                htmlFor: "email"
            }
        },
        {
            tipo: "password",
            name: "newpassword",
            placeholder: "Ingresar contraseña",
            // pattern: PatronesCampo.password,
            autocomplete: "newpassword",
            minlength: 8,
            maxlength: 128,
            required: true,
            label: {
                id: "newpassword",
                htmlFor: "newpassword"
            }
        },
        {
            tipo: "password",
            name: "validate-password",
            placeholder: "Ingresar tu contraseña nuevamente",
            // pattern:"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+",
            minlength: 8,
            maxlength: 128,
            required: true,
            label: {
                id: "validate-password",
                htmlFor: "validate-password"
            }
        },
        {
            tipo: "checkbox",
            name: "terminos_condiciones",
            idTerminos: "aceptar_terminos",
            required: true,
            label: {
                id: "terminos_condiciones",
                texto: "Acepto los terminos y condiciones",
                htmlFor: "terminos_condiciones"
            }
        }
    ],
    // complementos: ComplementoRegistro,

    alt: {
        titulo: "Ya tienes una cuenta creada?",
        boton: "Inicia sesión"
    }
}