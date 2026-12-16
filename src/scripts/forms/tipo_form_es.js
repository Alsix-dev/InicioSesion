import {
    VerificarRegistro,
    VerificarSesion
} from "../../configs/validations_sesion.js";

export function TipoFormularioEs(formID, formData, HandleErrors){
    if(formID === "form-registro"){
        if(VerificarRegistro(formData, HandleErrors)){
            console.log("La cuenta se creo correctamente");
        }
    } else if(formID === "form-sesion"){
        if(VerificarSesion(formData, HandleErrors)){
            console.log("La cuenta inicio sesion correctamente");
        }
    }
}
