function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

function verificarSituacao(media) { 
} if (media >= 7) {
        return "Aprovado";
    } else if (media >= 5) {
        return "Recuperação";
    } else {
        return "Reprovado";
    }


function mostrarResultado(nome, media, situacao) {
    console.log("Aluno: " + nome);
    console.log("Média: " + media);
    console.log("Situação: " + situacao);
    
}


function calcularMaiorNota(nota1, nota2) {
    if (nota1 > nota2) {
        return nota1;
    } else {
        return nota2;
    }
}


// ALUNO 1 

let nome1 = "João";
let nota1A = 7;
let nota1B = 9;

let media1 = calcularMedia(nota1A, nota1B);
let situacao1 = verificarSituacao(media1);

mostrarResultado(nome1, media1, situacao1);

console.log("Maior nota: " + calcularMaiorNota(nota1A, nota1B));



// ALUNO 2

let nome2 = "Maria";
let nota2A = 6;
let nota2B = 9;

let media2 = calcularMedia(nota2A, nota2B);
let situacao2 = verificarSituacao(media2);

mostrarResultado(nome2, media2, situacao2);

console.log("Maior nota: " + calcularMaiorNota(nota2A, nota2B));



// ALUNO 3 

let nome3 = "Pedro";
let nota3A = 6;
let nota3B = 3;

let media3 = calcularMedia(nota3A, nota3B);
let situacao3 = verificarSituacao(media3);

mostrarResultado(nome3, media3, situacao3);

console.log("Maior nota: " + calcularMaiorNota(nota3A, nota3B));