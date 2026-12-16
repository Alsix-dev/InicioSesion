import { RegularesCampo } from "../scripts/forms/reglas_inputs";

const VerificarNombre = (nombre) => {
    if(typeof nombre !== "string"){
        return {
            hayError: true,
            msj: "El nombre debe ser una cadena de texto"
        };
    }

    if(!RegularesCampo.username_long.test(nombre)){
        return {
            hayError: true,
            msj: "El nombre debe tener entre 3 y 30 caracteres"
        };
    }

    if(RegularesCampo.espacios.test(nombre)){
        return {
            hayError: true,
            msj: "El nombre no puede tener espacios"
        };
    }
    
    if(RegularesCampo.caracteres_especiales.test(nombre)){
        return {
            hayError: true,
            msj: "El nombre no puede tener caracteres raros"
        };
    }

    return {
        hayError: false,
        msj: ""
    };
}

const VerificarEmail = (email) => {
    if(typeof email !== "string"){
        return {
            hayError: true,
            msj: "El email debe ser una cadena de texto"
        };
    }

    if(!RegularesCampo.email_long.test(email)){
        return {
            hayError: true,
            msj: "El email es obligatorio y no puede superar los 254 caracteres"
        };
    }

    if(RegularesCampo.espacios.test(email)){
        return {
            hayError: true,
            msj: "El email no puede tener espacios en blanco"
        };
    }

    if(!RegularesCampo.email.test(email)){
        return {
            hayError: true,
            msj: "El formato de email es incorrecto"
        };
    }

    return {
        hayError: false,
        msj: ""
    };
}

const VerificarPassword = (pass, validatePass) => {
    if(typeof pass !== "string" || typeof validatePass !== "string"){
        return {
            hayError: true,
            msj: "La contraseña debe ser una cadena de texto"
        };
    }
    
    if(pass !== validatePass){
        return {
            hayError: true,
            msj: "Las contraseñas no coinciden"
        };
    }

    if(!RegularesCampo.pass_long.test(pass)){
        return {
            hayError: true,
            msj: "La contraseña debe tener entre 8 y 128 caracteres"
        };
    }

    if(RegularesCampo.espacios.test(pass)){
        return {
            hayError: true,
            msj: "La contraseña no puedo incluir espacios"
        };
    }

    if(!RegularesCampo.mayusculas.test(pass)){
        return {
            hayError: true,
            msj: "La contraseña debe tener al menos una letra mayuscula"
        };

    }

    if(!RegularesCampo.numeros.test(pass)){
        return {
            hayError: true,
            msj: "La contraseña debe incluir al menos un numero"
        };
    }

    if(!RegularesCampo.caracteres_especiales.test(pass)){
        return {
            hayError: true,
            msj: "La contraseña debe incluir al menos un simbolo"
        };
    }

    return {
        hayError: false,
        msj: ""
    };
}

function VerificarRegistro(formData, handleError){
    const errors = {};
    const nombre = formData.get("username");
    const email = formData.get("email");
    const pass = formData.get("newpassword");
    const validatePass = formData.get("validate-password");
    const terminos = formData.get("terminos_condiciones") !== null;
    
    if(!terminos){
        console.log("No existe la casilla de terminos");
        return false;
    }

    const verifNombre = VerificarNombre(nombre);
    const verifEmail = VerificarEmail(email);
    const verifPass = VerificarPassword(pass, validatePass);

    if(verifNombre.hayError) errors.username = verifNombre;
    if(verifEmail.hayError) errors.email = verifEmail;
    if(verifPass.hayError) errors.newpassword = verifPass;

    if(!terminos){
        errors.terminos = {
            hayError: true,
            msj: "Debes aceptar los terminos y condiciones"
        };
    }

    handleError(errors);

    return Object.keys(errors).length === 0;
}

function VerificarSesion(form, handleError){
    let Flag = true;
    const email = form.get("email");
    const pass = form.get("current-password");

    const verifEmail = VerificarEmail(email);
    if(verifEmail.hayError) Flag = false;

    if(typeof pass !== "string" || pass.length === 0){
        console.log("Ingresa tu contraseña");
        return false;
    }

    return Flag;
}

export {
    VerificarRegistro,
    VerificarSesion
}
