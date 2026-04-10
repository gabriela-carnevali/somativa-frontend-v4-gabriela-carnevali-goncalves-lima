 document.addEventListener("DOMContentLoaded", function () {
  exibirBoasVindas();
});

function exibirBoasVindas() {
  const agora    = new Date();
  const hora     = agora.getHours();
  const minutos  = agora.getMinutes();

  const horaExata = hora + minutos / 60;

  let saudacao;
  if (horaExata < 12) {
    saudacao = "Bom dia! Bem-vindo à Sessão Matinê!";
  } else if (horaExata >= 12 && horaExata < 18) {
    saudacao = "Boa tarde! Sessão da Tarde liberada!";
  } else {
    saudacao = "Boa noite! Prepare-se para a Sessão Coruja!";
  }

  const horarioSaudacao = document.querySelector("#saudacao-cinema");
  if (horarioSaudacao) {
    horarioSaudacao.textContent = saudacao;
  }
}


const botaoVip = document.querySelector("#banner-vip");

    botaoVip.addEventListener("mouseover", () => {
      botaoVip.classList.add('modo-vip')
    });

    botaoVip.addEventListener("mouseout", () => {
       botaoVip.classList.remove('modo-vip')
    });


const inputQtdIngresso = document.querySelector('#qtd-ingressos');

const textoPreco = document.querySelector('#total-pagar')

if (inputQtdIngresso && textoPreco) {
    inputQtdIngresso.addEventListener("input", () => {
        const precoUnitario = 35.0
        const total = Number(inputQtdIngresso.value) * precoUnitario
        textoPreco.textContent = `R$ ${total.toFixed(2)} `
    })
}

const publicar = document.querySelector("#btn-publicar")

const nomeFilme = document.querySelector("#nome-filme")

const mural = document.querySelector("#mural-criticas")

publicar.addEventListener("click", () => {
    mural.innerHTML +=  `<article class='card-critica'><h3>🎬 Filme: ${nomeFilme} ⭐</h3></article>`
});


const apagar = document.querySelector("#btn-apagar")

apagar.addEventListener("click", () => {
    mural.innerHTML = ""
    nomeFilme.focus()
})