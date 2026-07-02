const path = require("path");

const { askAI } = require("../services/aiService");

// AI Page
const aiPage = (req, res) => {
    res.sendFile(
        path.join(__dirname, "../views/ai.html")
    );
};

// Ask AI
const getAIResponse = async (req, res) => {
    try {
        const { question } = req.body;
        if (!question) {
            return res.status(400).json({
                success: false,
                message: "Question is required."
            });
        }

        const prompt = `

You are HealthBridge AI Assistant.

Answer only health related questions.

Never prescribe medicines.

Always suggest consulting a qualified doctor for diagnosis.

Question:
${question}

`;

        const answer = await askAI(prompt);
        res.status(200).json({
            success: true,
            answer
        });
    }

    catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Unable to generate response."
        });
    }
};

module.exports = {
    aiPage,
    getAIResponse
};