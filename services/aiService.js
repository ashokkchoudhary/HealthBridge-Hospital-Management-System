const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});

const askAI = async (question) => {

    try {

        const result = await model.generateContent(question);

        return result.response.text();

    }

    catch (error) {

        console.log(error);

        return "Unable to generate response.";

    }

};

module.exports = {
    askAI
};