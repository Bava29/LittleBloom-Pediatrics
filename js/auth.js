
document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       DARK MODE TOGGLE
    ================================= */

    const themeToggle = document.getElementById("lbThemeToggle");
    const themeIcon = document.getElementById("lbThemeIcon");

    const savedTheme = localStorage.getItem("littlebloom-theme");

    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark-mode");
    }

    function updateThemeIcon() {
        const isDark = document.documentElement.classList.contains("dark-mode");

        themeIcon.className = isDark
            ? "fas fa-sun"
            : "fas fa-moon";
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", function () {

        document.documentElement.classList.toggle("dark-mode");

        const isDark = document.documentElement.classList.contains("dark-mode");

        localStorage.setItem(
            "littlebloom-theme",
            isDark ? "dark" : "light"
        );

        updateThemeIcon();
    });


    /* =================================
       RTL TOGGLE
    ================================= */

    const rtlToggle = document.getElementById("lbRtlToggle");
    const savedDirection = localStorage.getItem("littlebloom-direction") || "ltr";

    document.documentElement.setAttribute("dir", savedDirection);
    rtlToggle.setAttribute("aria-pressed", savedDirection === "rtl" ? "true" : "false");

    rtlToggle.addEventListener("click", function () {
        const newDirection = document.documentElement.getAttribute("dir") === "rtl" ? "ltr" : "rtl";

        document.documentElement.setAttribute("dir", newDirection);
        localStorage.setItem("littlebloom-direction", newDirection);
        rtlToggle.setAttribute("aria-pressed", newDirection === "rtl" ? "true" : "false");
    });


    /* =================================
       PASSWORD SHOW / HIDE
    ================================= */

    const passwordInput = document.getElementById("lbLoginPassword");
    const passwordToggle = document.getElementById("lbPasswordToggle");
    const passwordEye = document.getElementById("lbPasswordEye");

    if (passwordInput && passwordToggle && passwordEye) {
        passwordToggle.addEventListener("click", function () {

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            passwordEye.className = isPassword
                ? "far fa-eye-slash"
                : "far fa-eye";

            passwordToggle.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );
        });
    }


    /* =================================
       LOGIN FORM - FRONTEND DEMO
    ================================= */

    const loginForm = document.getElementById("lbLoginForm");
    const loginStatus = document.getElementById("lbLoginStatus");

    if (loginForm && loginStatus) {
        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!loginForm.checkValidity()) {
                loginForm.reportValidity();
                return;
            }

            loginStatus.textContent =
                "Form validated! Connect your login backend to sign in.";

        });
    }

});


// =================================
// REGISTER PASSWORD SHOW / HIDE
// =================================

document.querySelectorAll(".lb-register-password-toggle")
    .forEach(function (toggle) {

        toggle.addEventListener("click", function () {

            const inputId = toggle.getAttribute("data-password");
            const passwordInput = document.getElementById(inputId);
            const eyeIcon = toggle.querySelector("i");

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            eyeIcon.className = isPassword
                ? "far fa-eye-slash"
                : "far fa-eye";

            toggle.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );

        });

    });


// =================================
// REGISTER FORM VALIDATION
// =================================

const registerForm = document.getElementById("lbRegisterForm");

if (registerForm) {

    const registerPassword = document.getElementById("lbRegisterPassword");
    const confirmPassword = document.getElementById("lbConfirmPassword");
    const registerStatus = document.getElementById("lbRegisterStatus");

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        registerStatus.textContent = "";

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        // CHECK PASSWORD MATCH
        if (registerPassword.value !== confirmPassword.value) {

            registerStatus.style.color = "#D9534F";
            registerStatus.textContent =
                "Passwords do not match. Please try again.";

            confirmPassword.focus();
            return;
        }

        // FRONTEND DEMO ONLY
        registerStatus.style.color = "#398052";
        registerStatus.textContent =
            "Your details are valid! Connect your registration backend to create an account.";

    });

}
