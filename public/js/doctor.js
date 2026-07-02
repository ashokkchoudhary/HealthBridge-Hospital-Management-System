checkLogin();

// Load Doctors
async function loadDoctors() {

    try {

        showLoader();

        const response = await fetch("/doctors-data", {

            headers: authHeaders

        });

        const data = await response.json();

        hideLoader();

        const doctorGrid = document.getElementById("doctorGrid");

        doctorGrid.innerHTML = "";

        data.doctors.forEach((doctor) => {

            doctorGrid.innerHTML += `

            <div class="doctor-card">

                <img
                    src="/images/doctor.jpg"
                    class="doctor-img"
                    alt="Doctor"
                >

                <h3>${doctor.name}</h3>

                <p>

                    <strong>Specialization:</strong>

                    ${doctor.specialization}

                </p>

                <p>

                    <strong>Qualification:</strong>

                    ${doctor.qualification}

                </p>

                <p>

                    <strong>Experience:</strong>

                    ${doctor.experience} Years

                </p>

                <p>

                    <strong>Consultation Fee:</strong>

                    ₹${doctor.consultationFee}

                </p>

                <p>

                    <strong>Timing:</strong>

                    ${doctor.timing}

                </p>

                <p>

                    <strong>Status:</strong>

                    ${doctor.available ? "Available" : "Unavailable"}

                </p>

                <p class="doctor-desc">

                    Experienced healthcare professional providing quality medical care.

                </p>

            </div>

            `;

        });

    }

    catch (error) {

        hideLoader();

        console.log(error);

        alert("Unable to Load Doctors");

    }

}

loadDoctors();