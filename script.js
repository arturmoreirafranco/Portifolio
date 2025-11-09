let trilho = document.getElementById("trilho");
let trilho1 = document.getElementById("trilho1");
let body = document.querySelector("body");
let btnMenu = document.getElementById("btn-menu");
let menu = document.getElementById("menu-mobile");

trilho.addEventListener("click", () => {
  trilho.classList.toggle("dark");
  body.classList.toggle("dark");
});

trilho1.addEventListener("click", () => {
  trilho1.classList.toggle("dark");
  body.classList.toggle("dark");
});

function mascara_telefone() {
  //limitador
  var tel = document.getElementById("telefone").value;
  console.log(tel);
  tel = tel.slice(0, 14); //(pode limitar a quantidade de char na entrada pelo java script)
  console.log(tel);
  document.getElementById("telefone").value = tel;
  tel = document.getElementById("telefone").value.slice(0, 10);
  console.log(tel);

  //máscara
  var tel_formatado = document.getElementById("telefone").value;
  if (tel_formatado[0] != "(") {
    if (tel_formatado[0] != undefined) {
      document.getElementById("telefone").value = "(" + tel_formatado[0];
    }
  }

  if (tel_formatado[3] != ")") {
    if (tel_formatado[3] != undefined) {
      document.getElementById("telefone").value =
        tel_formatado.slice(0, 3) + ")" + tel_formatado[3];
    }
  }

  if (tel_formatado[9] != "-") {
    if (tel_formatado[9] != undefined) {
      document.getElementById("telefone").value =
        tel_formatado.slice(0, 9) + "-" + tel_formatado[9];
    }
  }
}

const cards = document.querySelectorAll(".glow");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const closeBtn = document.querySelector(".close");

cards.forEach((glow) => {
  glow.addEventListener("click", () => {
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modalText.textContent = glow.getAttribute("data-text");
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

btnMenu.addEventListener("click", () => {
  menu.classList.add("abrir-menu");
});

menu.addEventListener("click", () => {
  menu.classList.remove("abrir-menu");
});

function salvarDados() {
  let nome = document.getElementById("nome").value;
  localStorage.setItem("nomeUsuario", nome);
  let phone = document.getElementById("telefone").value;
  localStorage.setItem("telefoneUsuario", phone);
  let email = document.getElementById("email").value;
  localStorage.setItem("emailUsuario", email);
  let mensagem = document.getElementById("mensagem").value;
  localStorage.setItem("mensagemUsuario", mensagem);
}
