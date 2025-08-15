const Constants = {
    //PROD
    

    // local
    addressAnalisis: 'http://localhost:8000',
    defaultNameAnalis: '',

    get analisisCuestionarios() { return `${this.defaultNameAnalis}/cuestionarios`; },
    get analisPorCuestionarios() { return `${this.defaultNameAnalis}/analizar_cuestionario`; },
};

export default Constants;
