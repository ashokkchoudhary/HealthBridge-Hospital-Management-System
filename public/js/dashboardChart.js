let chart;

// Dashboard Chart
function loadChart(data) {

    const ctx = document
        .getElementById("appointmentChart")
        .getContext("2d");

    if (chart) {

        chart.destroy();

    }

    chart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: [

                "Pending",
                "Confirmed",
                "Completed",
                "Cancelled"

            ],

            datasets: [

                {

                    data: [

                        data.pendingAppointments,
                        data.confirmedAppointments,
                        data.completedAppointments,
                        data.cancelledAppointments

                    ],

                    backgroundColor: [

                        "#ffc107",
                        "#17a2b8",
                        "#28a745",
                        "#dc3545"

                    ],

                    borderWidth: 1

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}