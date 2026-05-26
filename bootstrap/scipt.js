function calculaMedia() {
  var nome = document.getElementById("nomealuno").value;
  var n1 = parseFloat(document.getElementById("nota1").value);
  var n2 = parseFloat(document.getElementById("nota2").value);
  if (!nome || isNaN(n1) || isNaN(n2)) {
    alert("Por favor, preencha todos os campos corretamente.");
    return;
  }

  var media = (n1 + n2) / 2;
  var situacao;

  if (media < 5) {
    situacao = "Reprovado!";
  } else {
    situacao = "Aprovado!";
  }

  var resultado = document.getElementById("resultado");
  resultado.innerHTML =
    "A média do aluno " +
    nome +
    " é: " +
    media.toFixed(2) +
    "<br>Situação: " +
    situacao;
}

document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  calculaMedia();
});
