checkLogin();

// Ask AI
async function askAI() {

    const question = document
        .getElementById("question")
        .value
        .trim();

    if (!question) {

        alert("Please enter your question.");

        return;

    }

    try {

        showLoader();

        const response = await fetch("/ai", {

            method: "POST",

            headers: authHeaders,

            body: JSON.stringify({

                question

            })

        });

        const data = await response.json();

        hideLoader();

        document.getElementById("answer").innerHTML =

            data.success
            ? data.answer
            : data.message;

    }

    catch (error) {

        hideLoader();

        console.log(error);

        document.getElementById("answer").innerHTML =

            "Unable to get AI response.";

    }

}

// Enter Key Support
const questionBox = document.getElementById("question");

if (questionBox) {

    questionBox.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            e.preventDefault();

            askAI();

        }

    });

}