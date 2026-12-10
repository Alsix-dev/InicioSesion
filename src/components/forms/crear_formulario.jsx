import { TipoFormularioEs } from "../../scripts/forms/tipo_form_es.js";
import { CrearCampos } from "./crear_campos.jsx";

export const CrearFormulario = ({
    campos,
    complementos,
    boton,
    id
}) => {

    const HandleSubmit = (event) => {
        event.preventDefault();        
        const formData = new FormData(event.currentTarget);
        TipoFormularioEs(id, formData);
    }

    return (
            <form id={id} onSubmit={HandleSubmit}>
                <CrearCampos campos={campos}/>
                {complementos}
                <button type="submit">
                    {boton}
                </button>
            </form>
    );
}
