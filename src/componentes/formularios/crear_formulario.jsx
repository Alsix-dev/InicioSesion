import { CrearCampos } from "./crear_campos.jsx";

export const CrearFormulario = ({
    campos,
    complementos,
    boton,
    id,
    onSubmit
}) => {

    return (
            <form id={id} onSubmit={onSubmit}>
                <CrearCampos campos={campos}/>
                {complementos}
                <button type="submit">
                    {boton}
                </button>
            </form>
    );
}
