const btn = document.getElementById('summarizeBtn');
const description = document.getElementById('product-desc');
const aiSummarize = document.getElementById('ai-summary');
const eq = document.getElementById('eq');

// ⚠️ Only for learning/demo — do not ship an API key in client-side code.
const API_KEY = "";

function setLoading(isLoading) {
    btn.disabled = isLoading;
    eq.classList.toggle('is-active', isLoading);
}

function renderBullets(text) {
    const lines = text
        .split('\n')
        .map(line => line.replace(/^[\s•*-]+/, '').trim())
        .filter(Boolean);

    if (lines.length === 0) {
        aiSummarize.textContent = text;
        aiSummarize.classList.remove('placeholder');
        return;
    }

    const list = document.createElement('ul');
    lines.forEach(line => {
        const item = document.createElement('li');
        item.textContent = line;
        list.appendChild(item);
    });

    aiSummarize.innerHTML = '';
    aiSummarize.classList.remove('placeholder');
    aiSummarize.appendChild(list);
}

btn.addEventListener('click', async () => {
    if (!API_KEY) {
        aiSummarize.textContent = 'Add your Gemini API key in script.js to enable summaries.';
        aiSummarize.classList.add('placeholder');
        return;
    }

    setLoading(true);
    aiSummarize.classList.remove('placeholder');
    aiSummarize.textContent = 'Reading the description…';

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

        renderBullets(result);

    } catch (error) {
        console.error(error);
        aiSummarize.textContent = "Couldn't generate a summary. Try again.";
        aiSummarize.classList.remove('placeholder');
    } finally {
        setLoading(false);
    }
});