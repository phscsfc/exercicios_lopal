// Quando o dinheiro dobra? Leia o valor investido e a taxa de rendimento mensal. Exiba quantos meses são necessários para o valor dobrar.

let inves = Number(prompt("Digite o valor investido: "))
let renda = Number(prompt("Digite quanto é a taxa de rendimento mensal: "))
let meta = inves*2
let mes = 0
while(inves < meta){
    inves += renda 
    mes++
}
console.log(`O tanto de meses até alcançar o dobro de ${inves/2} foi de ${mes} meses`)