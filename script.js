const btn = document.getElementById('summarizeBtn');
const description = document.getElementById('product-desc');
const aiSummarize = document.getElementById('ai-summary');

// ⚠️ Only for learning/demo
const API_KEY = "";

btn.addEventListener('click', async () => {
    aiSummarize.innerText = "Summarizing...";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `Summarize the following product description into EXACTLY 3-4 bullet points:
                                    - Each bullet must be max 10 words
                                    - No explanations, no extra text
                                    - No headings
                                       - No repetition
                                    - Focus only on key benefits
                

                                    ${description.innerText}`
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        const result =
            data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No summary generated.";

        // Show nicely formatted output
        aiSummarize.innerHTML = result.replace(/\n/g, "<br>");

    } catch (error) {
        console.error(error);
        aiSummarize.innerText = "An error occurred while summarizing. Please try again.";
    }
});