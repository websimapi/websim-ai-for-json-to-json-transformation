document.addEventListener('DOMContentLoaded', () => {
    const copyButton = document.getElementById('copy-button');
    const codeSnippet = document.getElementById('code-snippet');
    
    const runAIButton = document.getElementById('run-ai-button');
    const systemPromptTextarea = document.getElementById('system-prompt');
    const userPromptTextarea = document.getElementById('user-prompt');
    const outputArea = document.getElementById('output-area');
    const loader = document.getElementById('loader');

    // --- Copy to Clipboard functionality ---
    copyButton.addEventListener('click', () => {
        const code = codeSnippet.innerText;
        navigator.clipboard.writeText(code).then(() => {
            copyButton.textContent = 'Copied!';
            setTimeout(() => {
                copyButton.textContent = 'Copy to Clipboard';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            copyButton.textContent = 'Error';
        });
    });

    // --- Interactive Demo functionality ---
    runAIButton.addEventListener('click', async () => {
        const systemPrompt = systemPromptTextarea.value;
        const userPrompt = userPromptTextarea.value;

        if (!systemPrompt.trim() || !userPrompt.trim()) {
            outputArea.querySelector('code').textContent = 'Please provide both a system and a user prompt.';
            return;
        }

        // Show loader and disable button
        loader.classList.remove('hidden');
        runAIButton.disabled = true;
        runAIButton.textContent = 'Processing...';
        outputArea.querySelector('code').textContent = '';

        try {
            const completion = await websim.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt },
                ],
                json: true, // This is crucial!
            });

            // The content is a string, so we need to parse it to format it nicely
            const resultObject = JSON.parse(completion.content);
            
            // Format the JSON with 2-space indentation for readability
            const formattedJson = JSON.stringify(resultObject, null, 2);
            outputArea.querySelector('code').textContent = formattedJson;

        } catch (error) {
            console.error("Error during AI completion:", error);
            outputArea.querySelector('code').textContent = `An error occurred. Check the console for details.\n\n${error.message}`;
        } finally {
            // Hide loader and re-enable button
            loader.classList.add('hidden');
            runAIButton.disabled = false;
            runAIButton.textContent = 'Run AI';
        }
    });
});

