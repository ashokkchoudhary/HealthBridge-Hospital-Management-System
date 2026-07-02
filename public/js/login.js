// Redirect if Already Logged In
if (localStorage.getItem("token")) {

    window.location.href = "/";

}

// Login
document
.getElementById("loginForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document
        .getElementById("email")
        .value
        .trim();

    const password = document
        .getElementById("password")
        .value
        .trim();

    if (!email || !password) {

        alert("Please enter Email and Password.");

        return;

    }

    try {

        showLoader();

        const response = await fetch("/login", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email,
                password

            })

        });

        const data = await response.json();

        hideLoader();

        if (data.success) {

            localStorage.setItem("token", data.token);

            localStorage.setItem("adminName", data.admin.name);

            localStorage.setItem("adminEmail", data.admin.email);

            window.location.href = "/";

        }

        else {

            alert(data.message);

        }

    }

    catch (error) {

        hideLoader();

        console.log(error);

        alert("Server Error");

    }

});