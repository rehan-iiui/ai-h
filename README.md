# HomeworkAI

A ChatGPT-style homework companion for students, with a 10-minute subject session, 5-minute breaks, voice input where supported, and a weekly test conversation.

## Run locally
1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env`.
3. Add your OpenAI API key to `.env` (never put it in `index.html`).
4. Run `npm install`
5. Run `npm start`
6. Open http://localhost:3000

## Deploy
Deploy the folder to a Node.js host such as Render or Railway. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as server environment variables. Do not publish `.env`.

## Notes
- The frontend timer and recent-chat list are a first prototype; chats are not yet synced or stored in a database.
- Speech recognition availability depends on the browser and its permissions. Chrome commonly supports the Web Speech API; microphone access requires HTTPS or localhost.
- Weekly tests currently run as an AI-guided five-question conversation, not a separately scored exam report.
- The Replicate TTS token is reserved for the next integration step. This starter uses browser speech input and text responses; audio playback via Kokoro is not wired in yet.
- Subject list can be edited in `index.html`.
