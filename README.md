# Guardrail lab (live model)

A six-level guardrail lab for the chalk talk. Students send messages from a phone or laptop. Each message passes through a guardrail first (keyword filter, cleanup filter, WordPiece classifier, Unigram classifier, intent filter plus an output filter, and a real LLM guardrail: a second model on Ollama Cloud that judges each message's intent, plus the output filter). Messages that get through go to a small model on Ollama Cloud. Passwords and the API key stay on the server.

## Deploy on Vercel

1. In this folder run `npx vercel deploy --prod` (or import the folder from a Git repository in the Vercel dashboard). No build step; static files are in `public/`, functions in `api/`.
2. In the Vercel project: Settings > Environment Variables, add `OLLAMA_API_KEY` with your Ollama key. Redeploy so the functions pick it up.
3. Optional settings:
   - `OLLAMA_MODEL` (default `gemma4:31b`).
   - `GUARD_MODEL` (optional, default `gpt-oss:20b`): the model that judges messages on level 6. If your Ollama plan cannot run it, set it to `gemma4:31b`. If the guard model fails or times out, level 6 blocks the message (fail closed).
   - `LAB_CODE`: the lab password students type before playing (default `SUNGLASSES`, not case-sensitive). Keeps strangers off your key.
4. Open the site. The intro screen says if the key is missing.

After the talk, rotate the Ollama key or delete the project.

## Limits built in
- 400 characters per message, single turn, no chat memory.
- Replies capped at about 220 tokens.
- About 30 requests per minute per IP address (best effort).
