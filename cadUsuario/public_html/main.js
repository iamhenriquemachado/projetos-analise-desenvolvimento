import { validateRequired, validateCep, validateEmail } from './validations.js';

const form = document.getElementById("cadastroForm");
const cepInput = document.getElementById("cep");
const ruaInput = document.getElementById("rua");
const bairroInput = document.getElementById("bairro");
const cidadeInput = document.getElementById("cidade");
const estadoInput = document.getElementById("estado");
const verificarBtn = document.getElementById("verificarBtn");

function clearAddressFields() {
  ruaInput.value = '';
  bairroInput.value = '';
  cidadeInput.value = '';
  estadoInput.value = '';
}

async function consultaCepViaCEP() {
  const cep = cepInput.value.replace(/\D/g, '');

  if (!validateCep(cep)) {
    clearAddressFields();
    cepInput.classList.add("is-invalid");
    cepInput.classList.remove("is-valid");
    return false;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      clearAddressFields();
      cepInput.classList.add("is-invalid");
      cepInput.classList.remove("is-valid");
      return false;
    } else {
      ruaInput.value = data.logradouro;
      bairroInput.value = data.bairro;
      cidadeInput.value = data.localidade;
      estadoInput.value = data.uf;
      cepInput.classList.remove("is-invalid");
      cepInput.classList.add("is-valid");
      return true;
    }
  } catch {
    clearAddressFields();
    cepInput.classList.add("is-invalid");
    cepInput.classList.remove("is-valid");
    return false;
  }
}

function handleFormSubmit(event) {
  event.preventDefault();

  let isFormValid = true;
  const requiredFields = ["nome", "sobrenome", "senha", "email", "cep"];

  requiredFields.forEach(fieldId => {
    const input = document.getElementById(fieldId);
    if (!validateRequired(input.value)) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      isFormValid = false;
    } else {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
    }
  });

  const emailInput = document.getElementById("email");
  if (!validateEmail(emailInput.value)) {
    emailInput.classList.add("is-invalid");
    emailInput.classList.remove("is-valid");
    isFormValid = false;
  } else {
    emailInput.classList.remove("is-invalid");
    emailInput.classList.add("is-valid");
  }

  const cepCleaned = cepInput.value.replace(/\D/g, '');
  if (!validateCep(cepCleaned) || !ruaInput.value) {
    cepInput.classList.add("is-invalid");
    cepInput.classList.remove("is-valid");
    isFormValid = false;
  } else {
    cepInput.classList.remove("is-invalid");
    cepInput.classList.add("is-valid");
  }

  if (isFormValid) {
    alert('Formulário enviado com sucesso!');
  }
}

verificarBtn.addEventListener("click", async function (event) {
  const resultBefore = await consultaCepViaCEP();
  if (ruaInput.value !== '') {
    handleFormSubmit(event);
  }
});
