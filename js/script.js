function calcularCursos() {
    const natureza = Number(document.getElementById("natureza").value);
    const humanas = Number(document.getElementById("humanas").value);
    const linguagens = Number(document.getElementById("linguagens").value);
    const matematica = Number(document.getElementById("matematica").value);
    const redacao = Number(document.getElementById("redacao").value);

    const media = (natureza + humanas + linguagens + matematica + redacao) / 5;

    let cursos = "";

    if (media >= 750) {
        cursos = "Medicina, Engenharia Aeronáutica e Direito";
    } 
    else if (media >= 600) {
        cursos = "Engenharia Civil, Administração e Psicologia";
    } 
    else if (media >= 450) {
        cursos = "Pedagogia, Letras e Ciências Sociais";
    } 
    else {
        cursos = "Infelizmente, sua nota está abaixo da nota de corte mínima.";
    }

    alert(
        "Média: " + media + "\n" +
        "Cursos disponíveis: " + cursos
    );
}
