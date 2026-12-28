async function run(model, input) {
    const response = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`,
        {
            headers: {
                Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,,
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify(input)
        }
    );

    const result = await response.json();
    return result;
}

run("@cf/deepseek-ai/deepseek-v4.1-flash-1017", {
  messages: [
    {
      role: "system",
      content: "You are a friendly assistan that helps write stories",
    },
    {
      role: "user",
      content:
        "Write a short story about a llama that goes on a journey to find an orange cloud ",
    },
  ],
}).then((response) => {
  console.log(JSON.stringify(response));
});