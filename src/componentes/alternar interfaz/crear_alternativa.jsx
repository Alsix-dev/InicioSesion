export const CrearAlternativa = ({
    titulo,
    boton,
    id,
    onClick
}) => {
    return (
            <div className={`alt_main ${id}`}>
                <h2>{titulo}</h2>
                <button className="alt-auth" onClick={onClick}>
                    {boton}
                </button>
            </div>
    );
}
