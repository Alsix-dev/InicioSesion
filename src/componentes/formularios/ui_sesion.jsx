import { 
    CrearFormulario
} from "../formularios/formularios_barrel.js";

export const CrearMenu = ({ config }) => {
    const alternativas = config.alternativas?.();

    return (
        <div id="auth">
            <section className="auth_main">
                <h2>{config.titulo}</h2>

                <CrearFormulario 
                    campos={config.campos}
                    complementos={config.complementos?.() ?? undefined}
                    boton={config.boton}
                    id={config.formID}
                />
            </section>

            {alternativas && 
                <div className="auth_alternativas">
                    <span>Continua con google u otras opciones</span>
                    {alternativas}
                </div>
            }
        </div>
    );
}