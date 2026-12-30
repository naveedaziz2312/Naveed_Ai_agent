# Naveed Aziz AI

A mobile-first AI assistant starter. It includes a responsive chat interface, four assistant modes, a Node.js backend, and a server-side Gemini API connection.

## Included features

- Responsive dark navy and gold interface
- AI Chat, AI Writer, Coding Assistant, and Research Assistant modes
- Language preference: Auto, English, Roman Urdu, Urdu
- Conversation context during the current browser session
- Server-side Gemini API requests
- Health endpoint at `/api/health`
- Basic request-size checks and security headers
- Dockerfile for Cloud Run deployment

## Important

The project does not include an API key. Never place a real Gemini API key in `public/app.js`, `index.html`, or any file committed to GitHub.

## Run locally

Requires Node.js 20 or newer.

1. Set `GEMINI_API_KEY` in your environment.
2. Run `npm start`.
3. Open `http://localhost:8080`.

Example environment setup:

```bash
export GEMINI_API_KEY="YOUR_KEY"
export GEMINI_MODEL="gemini-2.5-flash"
npm start
```

On Windows PowerShell:

```powershell
$env:GEMINI_API_KEY="YOUR_KEY"
$env:GEMINI_MODEL="gemini-2.5-flash"
npm start
```

## Deploy to Google Cloud Run

1. Create a Google Cloud project and enable billing as required.
2. Enable the Cloud Run and Cloud Build APIs.
3. Build and deploy this folder using the Dockerfile.
4. Add `GEMINI_API_KEY` as a Cloud Run environment variable or, preferably, use Secret Manager.
5. Set `GEMINI_MODEL` to a model currently available to your Gemini API key.
6. Deploy and open the Cloud Run URL.
7. Visit `/api/health` to check whether the backend sees the API key.

Do not commit secrets to GitHub. Use Cloud Run environment variables or Secret Manager.

## Current scope and next development stages

This is a working foundation, not a finished autonomous multi-agent platform. The four modes guide the same Gemini model with different instructions. External research browsing, file upload, long-term memory, WhatsApp integration, tool execution, user accounts, and multi-agent orchestration are not implemented yet. Add and test each integration separately before describing it as active.
