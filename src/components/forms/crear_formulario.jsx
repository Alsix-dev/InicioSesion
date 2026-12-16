import { useState } from "react";
import { TipoFormularioEs } from "../../scripts/forms/tipo_form_es.js";
import { CrearCampos } from "./crear_campos.jsx";

export const CrearFormulario = ({
    campos,
    complementos,
    boton,
    id
}) => {

    const [errors, setErrors] = useState({});

    const HandleErrors = (newErrors) => {
        setErrors(newErrors);
    }

    const HandleSubmit = (event) => {
        event.preventDefault();        
        const formData = new FormData(event.currentTarget);
        TipoFormularioEs(id, formData, HandleErrors);
    }

    return (
            <form id={id} onSubmit={HandleSubmit} noValidate>
                <CrearCampos campos={campos} errors={errors}/>
                {complementos}
                <button type="submit">
                    {boton}
                </button>
            </form>
    );
}
