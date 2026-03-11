import { calcularMedia, definirStatus } from './opc.js'

// aluno 1
let nota1aluno1 = parseInt(document.querySelector('.nota1_aluno1').textContent)
let nota2aluno1 = parseInt(document.querySelector('.nota2_aluno1').textContent)
let nota3aluno1 = parseInt(document.querySelector('.nota3_aluno1').textContent)

let media = calcularMedia(nota1aluno1, nota2aluno1, nota3aluno1)

document.querySelector('.media_aluno1').textContent = media.toFixed(2)

definirStatus(media, 1)


// aluno 2
let nota1aluno2 = parseInt(document.querySelector(".nota1_aluno2").textContent)
let nota2aluno2 = parseInt(document.querySelector(".nota2_aluno2").textContent)
let nota3aluno2 = parseInt(document.querySelector(".nota3_aluno2").textContent)

let mediaaluno2 = calcularMedia(nota1aluno2, nota2aluno2 ,nota3aluno2)

document.querySelector('.media_aluno2').textContent = mediaaluno2.toFixed(2)

definirStatus(mediaaluno2, 2)


// aluno 3
let nota1aluno3 = parseInt(document.querySelector(".nota1_aluno3").textContent)
let nota2aluno3 = parseInt(document.querySelector(".nota2_aluno3").textContent)
let nota3aluno3 = parseInt(document.querySelector(".nota3_aluno3").textContent)

let mediaaluno3 = calcularMedia(nota1aluno3, nota2aluno3 ,nota3aluno3)

document.querySelector('.media_aluno3').textContent = mediaaluno3.toFixed(2)

definirStatus(mediaaluno3, 3)


// aluno 4
let nota1aluno4 = parseInt(document.querySelector(".nota1_aluno4").textContent)
let nota2aluno4 = parseInt(document.querySelector(".nota2_aluno4").textContent)
let nota3aluno4 = parseInt(document.querySelector(".nota3_aluno4").textContent)

let mediaaluno4 = calcularMedia(nota1aluno4, nota2aluno4 ,nota3aluno4)

document.querySelector('.media_aluno4').textContent = mediaaluno4.toFixed(2)

definirStatus(mediaaluno4, 4)


// aluno 5
let nota1aluno5 = parseInt(document.querySelector(".nota1_aluno5").textContent)
let nota2aluno5 = parseInt(document.querySelector(".nota2_aluno5").textContent)
let nota3aluno5 = parseInt(document.querySelector(".nota3_aluno5").textContent)

let mediaaluno5 = calcularMedia(nota1aluno5, nota2aluno5 ,nota3aluno5)

document.querySelector('.media_aluno5').textContent = mediaaluno5.toFixed(2)

definirStatus(mediaaluno5, 5)


// aluno 6
let nota1aluno6 = parseInt(document.querySelector(".nota1_aluno6").textContent)
let nota2aluno6 = parseInt(document.querySelector(".nota2_aluno6").textContent)
let nota3aluno6 = parseInt(document.querySelector(".nota3_aluno6").textContent)

let mediaaluno6 = calcularMedia(nota1aluno6, nota2aluno6 ,nota3aluno6)

document.querySelector('.media_aluno6').textContent = mediaaluno6.toFixed(2)

definirStatus(mediaaluno6, 6)


// aluno 7
let nota1aluno7 = parseInt(document.querySelector(".nota1_aluno7").textContent)
let nota2aluno7 = parseInt(document.querySelector(".nota2_aluno7").textContent)
let nota3aluno7 = parseInt(document.querySelector(".nota3_aluno7").textContent)

let mediaaluno7 = calcularMedia(nota1aluno7, nota2aluno7 ,nota3aluno7)

document.querySelector('.media_aluno7').textContent = mediaaluno7.toFixed(2)

definirStatus(mediaaluno7, 7)