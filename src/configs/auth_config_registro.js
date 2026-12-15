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
            required: true
        },
        {
            tipo: "email",
            name: "email",
            placeholder: "Email",
            minlength: 8,
            maxlength: 254,
            pattern: PatronesCampo.email,
            autocomplete: "email",
            required: true
        },
        {
            tipo: "password",
            name: "new-password",
            placeholder: "Ingresar contraseña",
            // pattern: PatronesCampo.password,
            autocomplete: "new-password",
            minlength: 8,
            maxlength: 128,
            required: true
        },
        {
            tipo: "password",
            name: "validate-password",
            placeholder: "Ingresar tu contraseña nuevamente",
            // pattern:"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+",
            minlength: 8,
            maxlength: 128,
            required: true
        },
        {
            tipo: "checkbox",
            name: "terminos_condiciones",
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