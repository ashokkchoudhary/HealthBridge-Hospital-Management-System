checkLogin();

// Load Patients
async function loadPatients() {

    try {

        showLoader();

        const response = await fetch("/patients", {

            headers: authHeaders

        });

        const data = await response.json();

        hideLoader();

        const tableBody =
            document.querySelector("#patientTable tbody");

        tableBody.innerHTML = "";

        data.patients.forEach((patient) => {

            tableBody.innerHTML += `

            <tr>

                <td>${patient.name}</td>

                <td>${patient.email}</td>

                <td>${patient.phone}</td>

                <td>${patient.age}</td>

                <td>${patient.gender}</td>

                <td>${patient.bloodGroup}</td>

            </tr>

            `;

        });

    }

    catch (error) {

        hideLoader();

        console.log(error);

    }

}

// Register Patient
document
.getElementById("registerForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (!validateForm()) {

        return;

    }

    const patient = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        age: document.getElementById("age").value,

        gender: document.getElementById("gender").value,

        bloodGroup: document.getElementById("bloodGroup").value,

        address: document.getElementById("address").value.trim()

    };

    try {

        showLoader();

        const response = await fetch("/register", {

            method: "POST",

            headers: authHeaders,

            body: JSON.stringify(patient)

        });

        const data = await response.json();

        hideLoader();

        alert(data.message);

        if (data.success) {

            document
                .getElementById("registerForm")
                .reset();

            loadPatients();

        }

    }

    catch (error) {

        hideLoader();

        console.log(error);

        alert("Server Error");

    }

});

loadPatients();