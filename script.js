const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const successMsg = document.querySelector(".success");

function showError(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
}

function clearError(input) {
    const error = input.nextElementSibling;
    error.textContent = "";
}

nameInput.addEventListener("blur", () => {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
    } else {
        clearError(nameInput);
    }
});

emailInput.addEventListener("blur", () => {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, "Enter a valid email");
    } else {
        clearError(emailInput);
    }
});

phoneInput.addEventListener("blur", () => {
    if (!/^\d{10}$/.test(phoneInput.value)) {
        showError(phoneInput, "Enter 10 digit phone number");
    } else {
        clearError(phoneInput);
    }
});

passwordInput.addEventListener("blur", () => {
    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
    } else {
        clearError(passwordInput);
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    successMsg.textContent = "Form submitted successfully!";
});
