// 19. Conta de luz. Leia o consumo em kWh e a bandeira (verde, amarela, vermelha1, vermelha2). Tarifa base: R$ 0,80/kWh. Adicional por kWh: amarela R$ 0,02, vermelha1 R$ 0,04, vermelha2 R$ 0,08. Exiba o total.

let consumo = Number(prompt("Digite o quanto você consome de kWh: "))
let bandeira = prompt("Digite qual é a sua bandeira (amarela, vermelha1, vermelha2): ").toLowerCase().trim()
switch (bandeira) {
    case "amarela":
        console.log(`O consumo total é: ${(0.80 + (consumo * 0.02)).toFixed(2)}`)
        break;
    case "vermelha1":
        console.log(`O consumo total é: ${(0.80 + (consumo * 0.04)).toFixed(2)}`)
        break;
    case "vermelha2":
        console.log(`O consumo total é: ${(0.80 + (consumo * 0.08)).toFixed(2)}`)
        break;
}