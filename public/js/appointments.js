checkLogin();

// Load Appointments
async function loadAppointments() {

    try {

        showLoader();

        const response = await fetch("/appointments-data", {

            headers: authHeaders

        });

        const data = await response.json();

        hideLoader();

        const table = document.getElementById("appointmentTable");

        table.innerHTML = "";

        data.appointments.forEach((appointment) => {

            table.innerHTML += `

            <tr>

                <td>${appointment.patientName}</td>

                <td>${appointment.patientEmail}</td>

                <td>${appointment.doctorName}</td>

                <td>${formatDate(appointment.date)}</td>

                <td>${appointment.time}</td>

                <td>

                    <select onchange="updateStatus('${appointment._id}',this.value)">

                        <option value="Pending" ${appointment.status==="Pending"?"selected":""}>Pending</option>

                        <option value="Confirmed" ${appointment.status==="Confirmed"?"selected":""}>Confirmed</option>

                        <option value="Completed" ${appointment.status==="Completed"?"selected":""}>Completed</option>

                        <option value="Cancelled" ${appointment.status==="Cancelled"?"selected":""}>Cancelled</option>

                    </select>

                </td>

                <td>

                    ${appointment.report ?

                    `<a href="/appointments/report/${appointment._id}">Download</a>`

                    :

                    `<input type="file" onchange="uploadReport('${appointment._id}',this.files[0])">`

                    }

                </td>

                <td>

                    <button onclick="editAppointment('${appointment._id}')">

                        Edit

                    </button>

                    <button onclick="deleteAppointment('${appointment._id}')">

                        Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch (error) {

        hideLoader();

        console.log(error);

    }

}

// Update Status
async function updateStatus(id, status) {

    try {

        await fetch(`/appointments/status/${id}`, {

            method: "PATCH",

            headers: authHeaders,

            body: JSON.stringify({ status })

        });

    }

    catch (error) {

        console.log(error);

    }

}

// Upload Report
async function uploadReport(id, file) {

    const formData = new FormData();

    formData.append("report", file);

    try {

        await fetch(`/appointments/upload/${id}`, {

            method: "POST",

            headers: {

                Authorization: `Bearer ${token}`

            },

            body: formData

        });

        alert("Report Uploaded Successfully");

        loadAppointments();

    }

    catch (error) {

        console.log(error);

    }

}

// Delete Appointment
async function deleteAppointment(id) {

    if (!confirm("Delete this appointment?")) return;

    try {

        const response = await fetch(`/appointments/${id}`, {

            method: "DELETE",

            headers: authHeaders

        });

        const data = await response.json();

        alert(data.message);

        loadAppointments();

    }

    catch (error) {

        console.log(error);

    }

}

// Edit Appointment
async function editAppointment(id) {

    const patientName = prompt("Patient Name");

    const doctorName = prompt("Doctor Name");

    const date = prompt("Date (YYYY-MM-DD)");

    const time = prompt("Time (HH:MM)");

    if (!patientName || !doctorName || !date || !time) return;

    try {

        const response = await fetch(`/appointments/${id}`, {

            method: "PUT",

            headers: authHeaders,

            body: JSON.stringify({

                patientName,

                doctorName,

                date,

                time

            })

        });

        const data = await response.json();

        alert(data.message);

        loadAppointments();

    }

    catch (error) {

        console.log(error);

    }

}

loadAppointments();