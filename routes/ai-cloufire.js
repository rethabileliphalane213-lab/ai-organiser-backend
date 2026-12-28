import "dotenv/config";


console.log({
    accountIdLoaded: Boolean(process.env.CLOUDFLARE_ACCOUNT_ID),
    tokenLoaded: Boolean(process.env.CLOUDFLARE_API_TOKEN)
});
async function run(model, input) {
    const response = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`,
        {
            headers: {
                Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify(input)
        }
    );

    const result = await response.json();
    return result;
}

run("@cf/zai-org/glm-4.7-flash", {
    messages: [
        {
            role: "system",
            content: "You are an AI organiser. Summarise notes and extract action items. Return JSON with summary and tasks. Each task must have task, owner, dueDate and priority. Use null when information is missing."
        },
        {
            role: "user",
            content: "Meeting with Sarah tomorrow. John must finish the homepage by Friday. I need to review the database changes. The login bug is urgent."
        }
    ]
}).then((response) => {
    console.log(JSON.stringify(response, null, 2));
});