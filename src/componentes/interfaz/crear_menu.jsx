export const CrearMenu = ({
    titulo,
    formulario,
    alternativas
}) => {
    return (
        <>
            <section className="auth_main">
                <h2>{titulo}</h2>
                {formulario}
            </section>
            {alternativas && 
                <div className="auth_alternativas">
                    <span>Continua con google u otras opciones</span>
                    {alternativas}
                </div>
            }
        </>
    );
}
