 const emailInput = document.querySelector(".email-input");


const errorMessage = document.querySelector(".error-message");

const emailForm = document.querySelector(".early-access-form");

const successMessage = document.querySelector(".success-message");

 emailForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (emailInput.checkValidity() === false) {
        errorMessage.style.display = "block";
    } else {
        errorMessage.style.display = "none";
        successMessage.style.display = "block";
        emailInput.value = "";
    }
 });


emailInput.addEventListener("input", function (){
errorMessage.style.display = "none";
});