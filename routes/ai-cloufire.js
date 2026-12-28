import "dotenv/config";


console.log({
    accountIdLoaded: Boolean(process.env.CLOUDFLARE_ACCOUNT_ID),
    tokenLoaded: Boolean(process.env.CLOUDFLARE_API_TOKEN)
});
async function run(model = "@cf/zai-org/glm-4.7-flash", input) {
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


export default run