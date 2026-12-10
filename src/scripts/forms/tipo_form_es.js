import {
    VerificarRegistro,
    VerificarSesion
} from "../../validations/validations_sesion.js";

export function TipoFormularioEs(formID, formData){
    if(formID === "form-registro"){
        if(VerificarRegistro(formData)){
            console.log("La cuenta se creo correctamente");
        }
    } else if(formID === "form-sesion"){
        if(VerificarSesion(formData)){
            console.log("La cuenta inicio sesion correctamente");
        }
    }
}
