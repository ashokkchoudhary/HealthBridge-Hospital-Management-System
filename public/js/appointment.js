checkLogin();

// Load Doctors
async function loadDoctors() {

    try {

        const response = await fetch("/doctors-data", {

            headers: authHeaders

        });

        const data = await response.json();

        const doctorSelect = document.getElementById("doctorName");

        doctorSelect.innerHTML =
            `<option value="">Select Doctor</option>`;

        data.doctors.forEach((doctor) => {

            if (doctor.available) {

                doctorSelect.innerHTML += `

                    <option value="${doctor.name}">

                        ${doctor.name} - ${doctor.specialization}

                    </option>

                `;

            }

        });

    }

    catch (error) {

        console.log(error);

    }

}

// Book Appointment
document
.getElementById("appointmentForm")
.addEventListener("submit", async function (e) {

    e.preventDefault();

    const appointment = {

        patientName: document.getElementById("patientName").value.trim(),

        patientEmail: document.getElementById("patientEmail").value.trim(),

        doctorName: document.getElementById("doctorName").value,

        date: document.getElementById("date").value,

        time: document.getElementById("time").value

    };

    try {

        showLoader();

        const response = await fetch("/book-appointment", {

            method: "POST",

            headers: authHeaders,

            body: JSON.stringify(appointment)

        });

        const data = await response.json();

        hideLoader();

        if (data.success) {

            alert(data.message);

            document
                .getElementById("appointmentForm")
                .reset();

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

// Initialize
loadDoctors();