import { RegularesCampo } from "../scripts/forms/reglas_inputs";

const VerificarNombre = (nombre) => {
    if(typeof nombre !== "string"){
        console.log("El nombre debe ser una cadena de texto");
        return false;
    }

    if(!RegularesCampo.username_long.test(nombre)){
        console.log("El nombre debe tener entre 3 y 30 caracteres");
        return false;
    }

    if(RegularesCampo.espacios.test(nombre)){
        console.log("El nombre no puede tener espacios");
        return false;
    }
    
    if(RegularesCampo.caracteres_especiales.test(nombre)){
        console.log("El nombre no puede tener caracteres raros");
        return false;
    }

    return true;
}

const VerificarEmail = (email) => {
    if(typeof email !== "string"){
        console.log("El email debe ser una cadena de texto");
        return false;
    }

    if(!RegularesCampo.email_long.test(email)){
        console.log("El email es obligatorio y no puede superar los 254 caracteres");
        return false;
    }

    if(RegularesCampo.espacios.test(email)){
        console.log("El email no puede tener espacios en blanco");
        return false;
    }

    if(!RegularesCampo.email.test(email)){
        console.log("El formato de email es incorrecto");
        return false;
    }

    return true;
}

const VerificarPassword = (pass, validatePass) => {
    if(typeof pass !== "string" || typeof validatePass !== "string"){
        console.log("La contraseña debe ser una cadena de texto");
        return false;
    }
    
    if(pass !== validatePass){
        console.log("Las contraseñas no coinciden");
        return false;
    }

    if(!RegularesCampo.pass_long.test(pass)){
        console.log("La contraseña debe tener entre 8 y 128 caracteres");
        return false;
    }

    if(RegularesCampo.espacios.test(pass)){
        console.log("La contraseña no puedo incluir espacios");
        return false;
    }

    if(!RegularesCampo.mayusculas.test(pass)){
        console.log("La contraseña debe tener al menos una letra mayuscula");
        return false;
    }

    if(!RegularesCampo.numeros.test(pass)){
        console.log("La contraseña debe incluir al menos un numero");
        return false;
    }

    if(!RegularesCampo.caracteres_especiales.test(pass)){
        console.log("La contraseña debe incluir al menos un simbolo");
        return false;
    }

    return true;
}

function VerificarRegistro(formData){
    const nombre = formData.get("username");
    const email = formData.get("email");
    const pass = formData.get("new-password");
    const validatePass = formData.get("validate-password");
    const terminos = formData.get("terminos_condiciones") !== null;
    
    if(!terminos){
        console.log("No existe la casilla de terminos");
        return false;
    }

    const verifNombre = VerificarNombre(nombre);
    const verifEmail = VerificarEmail(email);
    const verifPass = VerificarPassword(pass, validatePass);


    if(!terminos){
        console.log("Debes aceptar los terminos y condiciones");
    }

    return verifNombre && verifEmail && verifPass && terminos;
}

function VerificarSesion(form){
    const email = form.get("email");
    const pass = form.get("new-password");

    const verifEmail = VerificarEmail(email);

    if(typeof pass !== "string" || pass.length === 0){
        console.log("Ingresa tu contraseña");
        return false;
    }

    return verifEmail;
}

export {
    VerificarRegistro,
    VerificarSesion
}
