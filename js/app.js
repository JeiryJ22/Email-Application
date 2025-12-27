document.addEventListener("DOMContentLoaded", function () {

  const emailObj = {
    email: '',
    asunto: '',
    mensaje: '',
  }

  const form = document.querySelector("#formulario");
  const email = document.querySelector("#email");
  const subject = document.querySelector("#asunto");
  const message = document.querySelector("#mensaje");
  const spinner = document.querySelector("#spinner");
  const btnSubmit = document.querySelector("#formulario button[type=submit]");
  const btnReset = document.querySelector("#formulario button[type=reset]");

  //events
  email.addEventListener('blur', validations);
  subject.addEventListener('blur', validations);
  message.addEventListener('blur', validations);
  btnReset.addEventListener("click", function (e) {
    e.preventDefault();

    resetForm()
  });
  form.addEventListener('submit', loadingSpinner)


  //functions
  function validations(e) {
    const inputValue = e.target.value;
    const parentElementValue = e.target.parentElement;

    if (inputValue.trim() === '') {
      showAlert(`El campo ${e.target.id} no puede estar vacio`, parentElementValue);
      emailObj[e.target.name] = '';
      emailConfirmation();
      return;
    }

    if (e.target.id === 'email' && !emailValidation(inputValue)) {
      showAlert('El email no es válido', parentElementValue);
      emailObj[e.target.name] = '';
      emailConfirmation();
      return;
    }

    cleanAlert(parentElementValue);
    emailObj[e.target.name] = inputValue.trim().toLowerCase();
    emailConfirmation();
  }

  function emailValidation(email) {
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    const result = regex.test(email);
    return result;
  }

  function emailConfirmation() {
    const emailConfig = Object.values(emailObj).includes('');
    if (emailConfig) {
      btnSubmit.classList.add("opacity-50")
      btnSubmit.disabled = true;
    } else {
      btnSubmit.classList.remove("opacity-50")
      btnSubmit.disabled = false;
    }
  }

  function showAlert(message, inputRef) {
    cleanAlert(inputRef);

    const error = document.createElement("P");
    error.textContent = message;
    error.classList.add("bg-red-600", "text-white", "text-center", "p-2", "rounded-lg", "mt-2")
    inputRef.appendChild(error);

    setTimeout(() => {
      error.remove()
    }, 2000);
  }

  function cleanAlert(ref) {//limpia la alerta luego que el campo este correcto
    const alert = ref.querySelector(".bg-red-600");
    if (alert) {
      alert.remove();
    }
  }

  function loadingSpinner(e) {
    e.preventDefault();
    spinner.classList.add("flex");
    spinner.classList.remove("hidden");

    setTimeout(() => {
      spinner.classList.remove("flex");
      spinner.classList.add("hidden");
      resetForm();

      const successAlert = document.createElement("P");
      successAlert.classList.add("bg-green-500", "text-white", "font-bold", "mt-10", "text-center", "p-2", "rounded-lg");
      successAlert.textContent = "Mensaje enviado correctamente";
      form.appendChild(successAlert);

      setTimeout(() => {
        successAlert.remove()
      }, 3000);
    }, 3000);
  }

  function resetForm() {
    emailObj.email = '';
    emailObj.asunto = '';
    emailObj.mensaje = '';

    form.reset();
    emailConfirmation();
  }
})