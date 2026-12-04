const form = document.getElementById("inscricaoForm");
const telefoneInput = document.getElementById("telefone");
const emailInput = document.getElementById("email");
const cpfInput = document.getElementById("cpf");
const nascimentoInput = document.getElementById("nascimento");

function mostrarErro(input, idMensagem, mensagem) {
  const grupo = input.closest(".input-group") || input.parentElement;
  const spanErro = document.getElementById(idMensagem);
  if (grupo && grupo.classList.contains("input-group")) {
    grupo.classList.add("invalid");
  }
  if (spanErro) {
    spanErro.textContent = mensagem;
  }
}

function limparErro(input, idMensagem) {
  const grupo = input.closest(".input-group") || input.parentElement;
  const spanErro = document.getElementById(idMensagem);
  if (grupo && grupo.classList.contains("input-group")) {
    grupo.classList.remove("invalid");
  }
  if (spanErro) {
    spanErro.textContent = "";
  }
}

function validarTelefone(valor) {
  const limpo = valor.trim();
  if (!/^[\d\s()+-]+$/.test(limpo)) {
    return false;
  }
  const apenasNumeros = limpo.replace(/\D/g, "");
  return apenasNumeros.length === 10 || apenasNumeros.length === 11;
}

function validarEmail(valor) {
  const limpo = valor.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regexEmail.test(limpo);
}

function validarCPF(valor) {
  const cpf = valor.replace(/\D/g, "");

  if (cpf.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
    resto = 0;
  }
  if (resto !== parseInt(cpf.charAt(9), 10)) {
    return false;
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
    resto = 0;
  }
  if (resto !== parseInt(cpf.charAt(10), 10)) {
    return false;
  }

  return true;
}

function validarDataNascimento(valor) {
  const partes = valor.trim().split("/");
  if (partes.length !== 3) {
    return false;
  }

  const diaStr = partes[0];
  const mesStr = partes[1];
  const anoStr = partes[2];

  if (
    !/^\d{1,2}$/.test(diaStr) ||
    !/^\d{1,2}$/.test(mesStr) ||
    !/^\d{4}$/.test(anoStr)
  ) {
    return false;
  }

  const dia = parseInt(diaStr, 10);
  const mes = parseInt(mesStr, 10);
  const ano = parseInt(anoStr, 10);

  if (ano < 1900 || mes < 1 || mes > 12 || dia < 1 || dia > 31) {
    return false;
  }

  const data = new Date(ano, mes - 1, dia);
  const dataExiste =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!dataExiste) {
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  data.setHours(0, 0, 0, 0);

  return data <= hoje;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let formularioValido = true;

  if (!validarTelefone(telefoneInput.value)) {
    mostrarErro(
      telefoneInput,
      "erro-telefone",
      "Insira um número de telefone válido"
    );
    formularioValido = false;
  } else {
    limparErro(telefoneInput, "erro-telefone");
  }

  if (!validarEmail(emailInput.value)) {
    mostrarErro(emailInput, "erro-email", "Insira um e-mail válido");
    formularioValido = false;
  } else {
    limparErro(emailInput, "erro-email");
  }

  if (!validarCPF(cpfInput.value)) {
    mostrarErro(cpfInput, "erro-cpf", "Insira um CPF válido");
    formularioValido = false;
  } else {
    limparErro(cpfInput, "erro-cpf");
  }

  if (!validarDataNascimento(nascimentoInput.value)) {
    mostrarErro(
      nascimentoInput,
      "erro-nascimento",
      "Insira uma data de nascimento válida"
    );
    formularioValido = false;
  } else {
    limparErro(nascimentoInput, "erro-nascimento");
  }

  if (formularioValido) {
    alert("Dados validados com sucesso!");
  }
});


[telefoneInput, emailInput, cpfInput, nascimentoInput].forEach((input) => {
  input.addEventListener("input", () => {
    limparErro(input, "erro-" + input.id);
  });
});
