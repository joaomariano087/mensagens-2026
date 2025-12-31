const frases = [
  "Que 2026 seja um ano de novas conquistas e muita felicidade.",
  "Você sobreviveu a tudo até aqui. 2026 é seu ano.",
  "Leve esperança no coração e coragem nos passos em 2026.",
  "Que cada dia de 2026 traga um motivo para sorrir.",
  "O novo ano chega com novas chances. Aproveite.",
  "Confie no processo. Coisas incríveis estão vindo em 2026.",
  "Que a paz, a saúde e a alegria acompanhem você em 2026.",
  "Que 2026 te surpreenda positivamente."
];

const fraseEl = document.getElementById("frase");
const botao = document.getElementById("btn");
const contadorEl = document.getElementById("contador");

let ultimaFrase = -1;

botao.addEventListener("click", () => {
  fraseEl.classList.add("fade-out");

  setTimeout(() => {
    let i;
    do {
      i = Math.floor(Math.random() * frases.length);
    } while (i === ultimaFrase);

    ultimaFrase = i;
    fraseEl.textContent = frases[i];

    fraseEl.classList.remove("fade-out");
    fraseEl.classList.add("fade-in");

    criarConfete();
  }, 300);
});


const sparkleContainer = document.querySelector(".sparkles");
for (let i = 0; i < 35; i++) {
  const s = document.createElement("span");
  s.style.left = Math.random() * 100 + "vw";
  s.style.animationDuration = 4 + Math.random() * 4 + "s";
  sparkleContainer.appendChild(s);
}


function atualizarContador() {
  const agora = new Date();
  const anoNovo = new Date("2026-01-01T00:00:00");
  const diff = anoNovo - agora;

  if (diff <= 0) {
    contadorEl.textContent = "🎉 Feliz 2026! 🎉";
    return;
  }

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  contadorEl.textContent =
    `${dias}d ${horas}h ${minutos}m ${segundos}s para 2026`;
}

setInterval(atualizarContador, 1000);
atualizarContador();

function criarConfete() {
  for (let i = 0; i < 20; i++) {
    const c = document.createElement("div");
    c.classList.add("confete");

    c.style.setProperty("--x", `${Math.random() * 200 - 100}px`);
    c.style.setProperty("--y", `${Math.random() * -200 - 50}px`);

    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1000);
  }
}
