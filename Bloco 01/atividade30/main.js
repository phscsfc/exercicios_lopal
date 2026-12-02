// A máquina fica ligada até o usuário digitar sair. A cada compra: escolher o produto (switch), inserir dinheiro até cobrir o preço (while), calcular o troco e baixar o estoque. Produto esgotado não pode ser vendido. Ao desligar, exiba o faturamento total e quantas vendas foram feitas.

let produto = prompt("Digite o código do produto que você deseja comprar (Água = A1| Refrigerante = A2| Salgadinho = B1| Chocolate = B2").toUpperCase().trim()
let estoqueA1 = 3
let estoqueA2 = 2
let estoqueB1 = 2
let estoqueB2 = 1
let compra = 0
let quantidade = 0
let run = true

while(run){

    switch (produto) {
        case "A1":
            alert(`A água custa R$3,50 e tem ${estoqueA1} no estoque`)
            if (estoqueA1 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer,tem ${estoqueA1} `))
                let total = 3.50 * quantidade
                    if (quantidade > estoqueA1){
                        console.log("Não tem isso no estoque, ERRO!! ")
                        run = false
                        break;
                    }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total} no total para pagar: `))
                let troco = total - compra
                while (troco > 0) {
                    
                    let resto = Number(prompt(`Restou R$${troco}, pague o resto`))
                    troco -= resto 
                
                }
            estoqueA1 -= quantidade
            }
          
            break;
        case "A2":
            alert(`O refri custa R$6,00 e tem ${estoqueA2} no estoque`)
            if (estoqueA2 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer,tem ${estoqueA2} `))
                let total = 6 * quantidade
                    if (quantidade > estoqueA2){
                        console.log("Não tem isso no estoque, ERRO!! ")
                        run = false
                        break;
                    }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total} no total para pagar: `))
                let troco = total - compra
                while (troco > 0) {
                    
                    let resto = Number(prompt(`Restou R$${troco}, pague o resto`))
                    troco -= resto 
                
                }
            estoqueA2 -= quantidade
            }
              run = false
            break;
        case "B1":
            console.log(`O salgadinho custa R$7,50 e tem ${estoqueB1} no estoque`)
           if (estoqueB1 >= 1){
                let quantidade = Number(prompt(`Digite quantos em estoque você quer,tem ${estoqueB1} `))
                let total = 7.50 * quantidade
                    if (quantidade > estoqueB1){
                        console.log("Não tem isso no estoque, ERRO!! ")
                        run = false
                        break;
                    }
                let compra = Number(prompt(`Digite quanto você tem para pagar, você tem R$${total} no total para pagar: `))
                let troco = total - compra
                while (troco > 0) {
                    
                    let resto = Number(prompt(`Restou R$${troco}, pague o resto`))
                    troco -= resto 
                
                }
            estoqueB1 -= quantidade
            }
            run = false
            break;
        case "B2":
            console.log(`O chocolate custa R$5,00 e tem ${estoqueB2} no estoque`)

            break;
    
    }
}
