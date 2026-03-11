export function calcularMedia(nota1, nota2, nota3){
    let media = (nota1 + nota2 + nota3) / 3
    return media
}

export function definirStatus(media, numero){
    let status = document.querySelector(`.status_aluno${numero}`)

    if(media < 4){
        status.textContent = "REPROVADO"
    } else if(media < 6){
        status.textContent = "RECUPERAÇÃO"
    } else{
        status.textContent = "APROVADO"
    }
}