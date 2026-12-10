export const CrearCampos = ({ campos }) => {
    return (  
        <>
            {campos.map(attr => (
                attr.name === "terminos_condiciones" ? (
                    <label key={attr.name} htmlFor={attr.label.htmlFor} id={attr.label.id}>
                        <input
                            id={attr.label.htmlFor}
                            type = {attr.tipo}
                            name = {attr.name || undefined}
                            required = {attr.required || undefined}
                        />
                        <span>{attr.label.texto}</span>
                    </label>
                ):(
                <input
                    key={attr.name}
                    type = {attr.tipo}
                    name = {attr.name || undefined}
                    placeholder = {attr.placeholder || undefined}
                    required = {attr.required || undefined}
                    pattern = {attr.pattern || undefined}
                    minLength = {attr.minlength || undefined}
                    maxLength = {attr.maxlength || undefined}
                    title = {attr.title || undefined}
                    autoComplete = {attr.autocomplete || undefined}
                />
            )))}
        </>
    );
}
