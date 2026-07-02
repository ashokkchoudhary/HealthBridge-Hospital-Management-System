// Search Patients
const patientSearch = document.getElementById("searchPatient");

if (patientSearch) {

    patientSearch.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document
            .querySelectorAll("#patientTable tbody tr")
            .forEach((row) => {

                row.style.display =
                    row.innerText.toLowerCase().includes(value)
                        ? ""
                        : "none";

            });

    });

}

// Search Doctors
const doctorSearch = document.getElementById("searchDoctor");

if (doctorSearch) {

    doctorSearch.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document
            .querySelectorAll(".doctor-card")
            .forEach((card) => {

                card.style.display =
                    card.innerText.toLowerCase().includes(value)
                        ? ""
                        : "none";

            });

    });

}

// Search Appointments
const appointmentSearch = document.getElementById("searchAppointment");

if (appointmentSearch) {

    appointmentSearch.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document
            .querySelectorAll("#appointmentTable tr")
            .forEach((row) => {

                row.style.display =
                    row.innerText.toLowerCase().includes(value)
                        ? ""
                        : "none";

            });

    });

}