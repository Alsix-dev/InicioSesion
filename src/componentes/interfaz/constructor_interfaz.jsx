import { 
    CrearFormulario
} from "../formularios/formularios_barrel.js";

import {
    CrearMenu
} from "../interfaz/interfaz_barrel.js";

import {
    CrearAlternativa
} from "../alternar interfaz/alt_barrel.js";

export const ConstructorInterfaz = (config, onSubmit) => {
    const formulario = (
        <CrearFormulario 
            campos={config.campos}
            complementos={config.complementos?.() ?? undefined}
            boton={config.boton}
            id={config.formID}
            onSubmit={onSubmit}
        />
    );

    const alternar = (onClick) => (
        <CrearAlternativa
            titulo={config.alt.titulo}
            boton={config.alt.boton}
            id={config.id}
            onClick={onClick}
        />
    );

    const menu = (
        <CrearMenu
            titulo={config.titulo}
            formulario={formulario}
            alternativas={config.alternativas?.()}
        />
    );

    return { alternar, menu };
}
