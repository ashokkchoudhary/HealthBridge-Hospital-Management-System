checkLogin();

async function loadDashboard() {

    try {

        showLoader();

        const response = await fetch("/dashboard", {

            headers: authHeaders

        });

        const data = await response.json();

        hideLoader();

        const dashboard = data.dashboard;

        document.getElementById("patientCount").innerText =
            dashboard.totalPatients;

        document.getElementById("doctorCount").innerText =
            dashboard.totalDoctors;

        document.getElementById("appointmentCount").innerText =
            dashboard.totalAppointments;

        document.getElementById("pendingCount").innerText =
            dashboard.pendingAppointments;

        document.getElementById("completedCount").innerText =
            dashboard.completedAppointments;

        document.getElementById("cancelledCount").innerText =
            dashboard.cancelledAppointments;

        const table =
            document.getElementById("recentAppointments");

        table.innerHTML = "";

        dashboard.recentAppointments.forEach((appointment) => {

            table.innerHTML += `

            <tr>

                <td>${appointment.patientName}</td>

                <td>${appointment.doctorName}</td>

                <td>${formatDate(appointment.date)}</td>

                <td>${appointment.time}</td>

                <td>${appointment.status}</td>

            </tr>

            `;

        });

        loadChart(dashboard);

    }

    catch (error) {

        hideLoader();

        console.log(error);

    }

}

loadDashboard();