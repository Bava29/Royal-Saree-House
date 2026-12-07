
/* ==============================
   ROYAL SAREE HOUSE
   AUTHENTICATION PAGE JS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    const themeToggle = document.getElementById("rshThemeToggle");
    const rtlToggle = document.getElementById("rshRtlToggle");


    /* ==============================
       DARK MODE
    ================================= */

    function applyTheme(theme) {

        html.classList.toggle("dark-mode", theme === "dark");

        if (themeToggle) {

            themeToggle.innerHTML =
                theme === "dark"
                    ? '<i class="fas fa-sun"></i>'
                    : '<i class="fas fa-moon"></i>';

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark" ? "Enable light mode" : "Enable dark mode"
            );

        }

    }


    const savedTheme = localStorage.getItem("rsh-theme") || "light";

    applyTheme(savedTheme);


    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const isDark = html.classList.contains("dark-mode");

            const newTheme = isDark ? "light" : "dark";

            localStorage.setItem("rsh-theme", newTheme);

            applyTheme(newTheme);

        });

    }


    /* ==============================
       RTL MODE
    ================================= */

    function applyDirection(direction) {

        html.setAttribute("dir", direction);

        if (rtlToggle) {

            const isRTL = direction === "rtl";

            rtlToggle.innerHTML = isRTL
                ? '<i class="fas fa-right-left"></i>'
                : '<i class="fas fa-right-left"></i>';

            rtlToggle.setAttribute(
                "aria-label",
                isRTL ? "Switch to LTR mode" : "Switch to RTL mode"
            );

        }

    }


    const savedDirection =
        localStorage.getItem("rsh-direction") || "ltr";

    applyDirection(savedDirection);


    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const currentDirection = html.getAttribute("dir");

            const newDirection =
                currentDirection === "rtl" ? "ltr" : "rtl";

            localStorage.setItem("rsh-direction", newDirection);

            applyDirection(newDirection);

        });

    }


    /* ==============================
       PASSWORD SHOW / HIDE
    ================================= */

    const passwordToggles = document.querySelectorAll(
        ".rsh-auth-password-toggle"
    );

    passwordToggles.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.dataset.target;

            const passwordInput = document.getElementById(targetId);

            if (!passwordInput) return;

            const isPassword =
                passwordInput.type === "password";

            passwordInput.type =
                isPassword ? "text" : "password";

            button.innerHTML = isPassword
                ? '<i class="far fa-eye-slash"></i>'
                : '<i class="far fa-eye"></i>';

            button.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );

            button.setAttribute(
                "aria-pressed",
                isPassword ? "true" : "false"
            );

        });

    });


    /* ==============================
       REGISTER PASSWORD VALIDATION
    ================================= */

    const registerForm = document.getElementById("rshRegisterForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            const password = document.getElementById(
                "registerPassword"
            ).value;

            const confirmPassword = document.getElementById(
                "confirmPassword"
            ).value;

            if (password !== confirmPassword) {

                event.preventDefault();

                alert("Passwords do not match. Please try again.");

                return;

            }

            event.preventDefault();

            alert(
                "Your details are validated. Connect the registration backend to create your account."
            );

        });

    }


    /* ==============================
       LOGIN FORM
    ================================= */

    const loginForm = document.getElementById("rshLoginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert(
                "Login form validated. Connect your authentication backend to sign in."
            );

        });

    }

});
