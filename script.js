alert("Exercícios - S1_R4-AT2_LOPAL")
let desconto;
let preco;
let valorComDesconto

preco = Number(prompt("Digite o valor: "))
if (preco >= 150)
{
    valorComDesconto = preco - preco * 0.02
    alert("Preço com desconto é: " + valorComDesconto)
}
else
{
    desconto = preco * 0.02
    alert("Desconto = " + desconto)
}