function classificarAluno(media) {
    if (media >= 9) return "Excelente";
    if (media >= 7) return "Bom";
    if (media >= 6) return "Aprovado";
    return "Reprovado";
}

function gerarBoletim() {

    let resultadoHTML = "";

    for (let i = 0; i < alunos.length; i++) {

        let media = calcularMedia(alunos[i]);
        let classificacao = classificarAluno(media);

        let classe = media >= 6 ? "aprovado" : "reprovado";

        resultadoHTML += `
            <p class="${classe}">
                ${nomes[i]}: Média ${media.toFixed(1)} → ${classificacao}
            </p>
        `;
    }

    document.getElementById("resultado").innerHTML = resultadoHTML;
}