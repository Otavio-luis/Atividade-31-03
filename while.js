function calcularMedia(notas) {
    let soma = 0;
    let i = 0;

    while (i < notas.length) {
        soma += notas[i];
        i++;
    }

    return soma / notas.length;
}