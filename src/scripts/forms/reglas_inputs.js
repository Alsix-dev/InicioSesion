const PatronesCampo = Object.freeze({
    // CAMPOS COMPLETOS
    username: String.raw`[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9_]{3,30}`,
    email: String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`,
    password: String.raw`(?=.*[A-Z])(?=.*\d)\S{8,128}`,

    // TIPO DE CARACTERES
    minusculas: String.raw`[a-z]`,
    mayusculas: String.raw`[A-Z]`,
    numeros: String.raw`[0-9]`,
    simbolos: String.raw`[^A-Za-z0-9]`,
    caracteres_especiales: String.raw`[!@#$%^&*(),.?":{}|<>_\-+=/\\[\];'~]`,

    // LONGITUDES
    username_long: String.raw`.{3,30}`,
    pass_long: String.raw`.{8,128}`,
    email_long: String.raw`.{8,254}`,

    // ESPACIOS
    espacios: String.raw`\s`,
    sin_espacios: String.raw`\S`
});

const RegularesCampo = Object.freeze({
    // CAMPOS COMPLETOS
    username: new RegExp(`^(?:${PatronesCampo.username})$`),
    email: new RegExp(`^(?:${PatronesCampo.email})$`),
    password: new RegExp(`^(?:${PatronesCampo.password})$`),

    // TIPO DE CARACTERES
    minusculas: new RegExp(`${PatronesCampo.minusculas}`),
    mayusculas: new RegExp(`${PatronesCampo.mayusculas}`),
    numeros: new RegExp(`${PatronesCampo.numeros}`),
    simbolos: new RegExp(`${PatronesCampo.simbolos}`),
    caracteres_especiales: new RegExp(`${PatronesCampo.caracteres_especiales}`),

    // LONGITUDES
    username_long: new RegExp(`^${PatronesCampo.username_long}$`),
    email_long: new RegExp(`^${PatronesCampo.email_long}$`),
    pass_long: new RegExp(`^${PatronesCampo.pass_long}$`),

    // ESPACIOS
    espacios: new RegExp(`${PatronesCampo.espacios}`),
    sin_espacios: new RegExp(`${PatronesCampo.sin_espacios}`)
});

export {
    PatronesCampo,
    RegularesCampo
}
