# Reter Bot - AI Organiser (Backend)

This repository contains the backend API for **Reter Bot**, an AI-powered organiser that transforms unstructured text into summaries and actionable tasks.

The backend receives notes from the frontend, processes them using Cloudflare Workers AI, and stores the generated summaries and action items in a PostgreSQL database.

## Live Application

[Open Reter Bot](https://ai-organiser-mu.vercel.app)

## Backend API

https://rethafinalproject.onrender.com

## Frontend Repository

[View the Frontend Repository](https://github.com/rethabileliphalane213-lab/ai-organiser)

## Features

- **AI-powered note processing:** Uses Cloudflare Workers AI to analyse unstructured text.
- **Automatic summarisation:** Generates concise summaries from submitted notes.
- **Action item extraction:** Identifies tasks, owners, due dates, priorities, projects, and statuses where available.
- **Data persistence:** Stores generated summaries and action items in a PostgreSQL database.
- **Retrieve saved information:** Allows the frontend to fetch previously organised notes and tasks.
- **Error handling:** Handles unsuccessful requests and AI processing errors.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Cloudflare Workers AI
- PostgreSQL
- CORS
- dotenv

## AI Integration

The application uses the Cloudflare Workers AI model:

`@cf/zai-org/glm-4.7-flash`

The backend sends the user's notes to the AI model with instructions to return structured information containing:

- A short summary.
- Action items.
- Task owners, when identifiable.
- Due dates, when provided.
- Priority levels.
- Project names, when identifiable.
- Task statuses.

The AI is instructed not to invent missing information. For example, if a task has no clearly identified owner or deadline, those fields should remain unassigned.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/summarise` | Accepts notes and returns an AI-generated summary and action items. |
| POST | `/save` | Saves the organised summary and action items to the database. |
| GET | `/save` | Retrieves previously saved summaries and their associated action items. |

### Example: Summarise Notes

**Request**

```http
POST /summarise
Content-Type: application/json
```

```json
{
  "text": "Sarah must finish the homepage redesign by Friday. John completed the login page."
}
```

The endpoint returns a structured response containing the summary and extracted tasks.

### Example: Save Organised Results

**Request**

```http
POST /save
Content-Type: application/json
```

The frontend sends the organised data to be stored in the database.

### Example: Retrieve Saved Results

**Request**

```http
GET /save
```

Returns previously saved summaries and their associated action items.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL

You will also need a Cloudflare account with access to Workers AI.

### 1. Clone the repository

```bash
git clone https://github.com/rethabileliphalane213-lab/ai-organiser-backend.git
```

### 2. Navigate into the project directory

```bash
cd ai-organiser-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=4000
DATABASE_URL=your_postgresql_connection_string
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
FRONTEND_URL=your_frontend_link
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your `.env` file or expose your Cloudflare API token or database credentials publicly.

### 5. Start the server

```bash
node main.js
```

The backend will run locally on the configured port.

By default:

```text
http://localhost:4000
```

## Database

PostgreSQL is used to persist organised information.

Saved records contain summaries and their associated action items. Each action item stores relevant information such as its task description, owner, due date, priority, project, and status.

This allows users to retrieve previously organised information instead of losing it when they leave the application.

## Deployment

The backend is deployed on Render.

Environment variables and credentials are configured through the Render environment settings.

The frontend communicates with the deployed backend through its API URL.

## Future Improvements

- Add functionality to update task statuses.
- Introduce filtering and sorting by priority, due date, and completion status.
- Improve handling of ambiguous dates, task ownership, and project dependencies.
- Add authentication and user-specific task management.


