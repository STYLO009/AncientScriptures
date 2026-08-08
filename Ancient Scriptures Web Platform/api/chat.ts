// Example backend for the Scriptura Guide chat widget.
//
// WHERE THIS GOES:
//   If you deploy to Vercel: place this file at  /api/chat.ts  in your
//   project root (NOT inside src/) — Vercel auto-detects anything in /api
//   as a serverless function, no extra config needed.
//
//   If you deploy to Netlify: move this logic into
//   /netlify/functions/chat.ts and adapt the handler signature to Netlify's
//   (event, context) format — the Anthropic call itself stays identical.
//
//   If you're running your own Node server (e.g. Express): wrap the same
//   logic in an app.post("/api/chat", handler) route instead.
//
// SETUP:
//   1. Get an API key from https://console.anthropic.com
//   2. Set it as an environment variable named ANTHROPIC_API_KEY in your
//      hosting provider's dashboard (Vercel: Project Settings > Environment
//      Variables). NEVER hardcode it in this file or commit it to git.
//   3. For local development with Vite, add this to vite.config.ts so
//      requests to /api are forwarded to `vercel dev` (or your local
//      server) instead of 404ing:
//
//        server: {
//          proxy: { "/api": "http://localhost:3000" }
//        }

import type { VercelRequest, VercelResponse } from "@vercel/node"

interface ChatRequestBody {
  system?: string
  messages: { role: "user" | "assistant"; content: string }[]
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" })
    return
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    res.status(500).json({ error: "ANTHROPIC_API_KEY is not configured on the server" })
    return
  }

  const { system, messages } = req.body as ChatRequestBody

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "messages array is required" })
    return
  }

  try {
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 700,
        system: system ?? undefined,
        messages,
      }),
    })

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text()
      res.status(anthropicRes.status).json({ error: `Anthropic API error: ${errText}` })
      return
    }

    const data = await anthropicRes.json()
    const reply = data.content
      ?.map((block: { type: string; text?: string }) => (block.type === "text" ? block.text : ""))
      .filter(Boolean)
      .join("\n") ?? "I couldn't generate a response just now."

    res.status(200).json({ reply })
  } catch (err) {
    res.status(500).json({ error: "Failed to reach Anthropic API" })
  }
}