document
    .getElementById("loginBtn")
    .addEventListener("click", () => {

        window.location.href = `${CONFIG.API_URL}/auth/login`;

    });