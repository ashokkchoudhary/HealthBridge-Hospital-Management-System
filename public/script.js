function toggleMenu() {
    const menu = document.getElementById("dropdownMenu");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("phoneError").innerText = "";

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    if (email === "" || !email.includes("@")) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }

    if (phone.length !== 10 || isNaN(phone)) {
        document.getElementById("phoneError").innerText = "Enter valid 10 digit phone";
        valid = false;
    }

    return valid;
}

async function loadDoctors() {
    try {
        const response = await fetch("/doctors-data");
        const doctors = await response.json();

        const container = document.getElementById("doctor-table-body");

        if (!container) return;

        container.innerHTML = "";

        doctors.forEach(function (doctor) {
            const card = document.createElement("div");

            card.classList.add("doctor-card");

            card.innerHTML = `
                <img src="/doctor.jpg" class="doctor-img">
                <h3>${doctor.name}</h3>
                <p><strong>Specialization:</strong> ${doctor.specialization}</p>
                <p><strong>Available:</strong> ${doctor.timing}</p>
                <p class="doctor-desc">
                Experienced healthcare professional providing quality medical care.
                </p>
            `;

            container.appendChild(card);
        });
    } catch (error) {
        console.log("Error loading doctors:", error);
    }
}

if (window.location.pathname === "/doctor") {
    loadDoctors();
}

async function loadAppointments() {
    const response = await fetch("/appointments-data");
    const appointments = await response.json();

    const table = document.getElementById("appointment-table");

    if (!table) return;

    table.innerHTML = "";

    appointments.forEach(function (app) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${app.patientName}</td>
            <td>${app.doctorName}</td>
            <td>${app.date}</td>
            <td>${app.time}</td>
            <td>
                <button onclick="editAppointment('${app._id}','${app.patientName}','${app.doctorName}','${app.date}','${app.time}')">Edit</button>
                <button onclick="deleteAppointment('${app._id}')">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

if (window.location.pathname === "/appointments") {
    loadAppointments();
}

async function deleteAppointment(id) {
    await fetch(`/delete-appointment/${id}`, {
        method: "DELETE"
    });

    loadAppointments();
}

function editAppointment(id, patientName, doctorName, date, time) {
    const newPatient = prompt("Patient Name:", patientName);
    const newDoctor = prompt("Doctor Name:", doctorName);
    const newDate = prompt("Date:", date);
    const newTime = prompt("Time:", time);

    updateAppointment(id, newPatient, newDoctor, newDate, newTime);
}

async function updateAppointment(id, patientName, doctorName, date, time) {
    await fetch(`/update-appointment/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            patientName,
            doctorName,
            date,
            time
        })
    });

    loadAppointments();
}

async function loadPatients() {
    try {
        const response = await fetch("/patients");
        const patients = await response.json();

        const table = document.getElementById("patientTable");

        if (!table) return;

        table.innerHTML = `
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
            </tr>
        `;

        patients.forEach(function (p) {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${p.name}</td>
                <td>${p.email}</td>
                <td>${p.phone}</td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        console.log("Error loading patients:", error);
    }
}

if (window.location.pathname === "/register") {
    loadPatients();
}