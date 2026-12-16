export const CrearCampos = ({ campos, errors }) => {
    return (  
        <>
            {campos.map(attr => {
                const isCheckbox = attr.tipo === "checkbox";
                const error = errors[attr.name];
                const thereError = error?.hayError ?? false;
                const msj = error?.msj ?? "";
                const errorName = `${attr.name}-error`;
                return (
                <label 
                    key={attr.name} 
                    htmlFor={attr.label.htmlFor}
                    id={attr.idTerminos || undefined}
                >
                <input
                    id={attr.label.id}
                    type = {attr.tipo}
                    name = {attr.name || undefined}
                    placeholder = {attr.placeholder || undefined}
                    required = {attr.required || undefined}
                    pattern = {attr.pattern || undefined}
                    minLength = {attr.minlength || undefined}
                    maxLength = {attr.maxlength || undefined}
                    title = {attr.title || undefined}
                    aria-invalid={thereError}
                    aria-describedby={thereError ? errorName : undefined}
                    autoComplete = {attr.autocomplete || undefined}/>

                {isCheckbox ? attr.label.texto : null}

                {thereError && (
                    <span id={errorName} role="alert">
                        {msj}
                    </span>
                )}
                </label>
            )})}
        </>
    );
}
