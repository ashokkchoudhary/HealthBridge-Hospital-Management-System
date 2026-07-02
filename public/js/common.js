// JWT Token
const token = localStorage.getItem("token");

// Authentication Headers
const authHeaders = {

    "Content-Type": "application/json",

    "Authorization": `Bearer ${token}`

};

// Check Login
function checkLogin() {

    if (!token) {

        window.location.href = "/login";

    }

}

// Logout
function logout() {

    if (!confirm("Are you sure you want to logout?")) {

        return;

    }

    localStorage.removeItem("token");

    window.location.href = "/login";

}

// Toggle Dropdown
function toggleMenu() {

    const dropdown = document.getElementById("dropdownMenu");

    if (!dropdown) return;

    dropdown.style.display =
        dropdown.style.display === "block"
            ? "none"
            : "block";

}

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {

    const dropdown = document.getElementById("dropdownMenu");

    if (!dropdown) return;

    if (
        !event.target.closest(".menu-icon") &&
        !event.target.closest("#dropdownMenu")
    ) {

        dropdown.style.display = "none";

    }

});

// Form Validation
function validateForm() {

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");

    if (nameError) nameError.innerHTML = "";
    if (emailError) emailError.innerHTML = "";
    if (phoneError) phoneError.innerHTML = "";

    if (name && name.value.trim().length < 3) {

        if (nameError) {

            nameError.innerHTML = "Minimum 3 characters required.";

        }

        valid = false;

    }

    const emailRegex = /^\S+@\S+\.\S+$/;

    if (email && !emailRegex.test(email.value.trim())) {

        if (emailError) {

            emailError.innerHTML = "Enter a valid email.";

        }

        valid = false;

    }

    const phoneRegex = /^[0-9]{10}$/;

    if (phone && !phoneRegex.test(phone.value.trim())) {

        if (phoneError) {

            phoneError.innerHTML = "Enter a valid 10-digit phone number.";

        }

        valid = false;

    }

    return valid;

}

// Format Date
function formatDate(date) {

    return new Date(date).toLocaleDateString();

}

// Loader
function showLoader() {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.display = "flex";

    }

}

function hideLoader() {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.display = "none";

    }

}