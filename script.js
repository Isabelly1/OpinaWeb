
const selectHumor = document.getElementById("humor");
const btn = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");


function exibirMensagem() {
  const valor = selectHumor.value;

  if (valor === "feliz") {
    mensagem.textContent = "Que bom que você está feliz! Continue espalhando alegria!";
  } else if (valor === "triste") {
    mensagem.textContent = "Sinto muito que você esteja triste. Lembre-se de que dias melhores virão.";
  } else if (valor === "animado") {
    mensagem.textContent = "Uau! Que energia boa, mantenha esse ritmo!";
  } else if (valor === "cansado") {
    mensagem.textContent = "Você merece um descanso. Cuide-se e recarregue suas forças!";
  } else {
    mensagem.textContent = "Por favor, selecione um humor.";
  }
}


btn.addEventListener("click", exibirMensagem);
